// Controller decides WHAT TO DO.
const Url = require("../models/url.js");
const generateCode = require("../utils/generateCode.js");
const isExpired = require("../utils/isExpired.js");


// CREATE
const shortenUrl = async (req, res) => {
  try {
    const { url, expiresIn, customCode } = req.body;

    let shortCode;
    
     // Custom code
    if (customCode) {
      shortCode = customCode.toLowerCase();

      const existingUrl = await Url.findOne({ shortCode });

      if (existingUrl) {
        return res.status(409).json({
          error: "Custom short code already exists",
        });
      }

      shortCode = customCode;
    }
     // Random code
     else {
      while (true) {
        shortCode = generateCode();
        const existingUrl = await Url.findOne({ shortCode: shortCode });
        // checking whether that code already exists
        if (!existingUrl) break;
      }
    }

    const expiresAt = expiresIn
      ? new Date(Date.now() + expiresIn * 1000) //for millisecond(*1000)
      : undefined;

    //Date.now() returns the current date and time as a number of milliseconds
    //new Date() gives you a Date object representing the current date and time.

    const newUrl = await Url.create({
      originalUrl: url,
      shortCode: shortCode,
      expiresAt: expiresAt,
    }); //stores in mongoDB

    res.status(201).json({
      originalUrl: newUrl.originalUrl,
      shortUrl: `${process.env.BaseURL}/${newUrl.shortCode}`,
    });
  } catch (error) {
    next(error);
  }
};


// READ + REDIRECT
const redirectUrl = async (req, res) => {
  try {
    const shortCode = req.params.shortCode;

    const url = await Url.findOne({ shortCode: shortCode });

    if (!url) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    if (isExpired(url.expiresAt)) {
      return res.status(410).json({
        error: "Short URL has expired",
      });
    }

    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    next(error);
  }
};




// STATISTICS
const getStats = async (req, res) => {
  try {
    const shortCode = req.params.shortCode;

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }
    if (isExpired(url.expiresAt)) {
      return res.status(410).json({
        error: "Short URL has expired",
      });
    }
    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      clicks: url.clicks,
      createdAt: url.createdAt,
      updatedAt: url.updatedAt,
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
const updateUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const { url, expiresIn } = req.body;

    const updateData = {};

    if (url !== undefined) updateData.originalUrl = url;

    //for JavaScript object, if the property doesn't exist,
    // assigning it creates that property.

    if (expiresIn !== undefined) {
      updateData.expiresAt = new Date(Date.now() + expiresIn * 1000);
    }

    const updatedUrl = await Url.findOneAndUpdate({ shortCode }, updateData, {
      new: true,
      runValidators: true,
    });
    //with new:true mongoose returns updated document
    //{ runValidators: true } This tells Mongoose
    // Run the schema's validation rules while updating.

    if (!updatedUrl) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    res.json({
      message: "URL updated successfully",
      originalUrl: updatedUrl.originalUrl,
      shortCode: updatedUrl.shortCode,
      updatedAt: updatedUrl.updatedAt,
    });
  } catch (error) {
    next(error);
  }
};

//DELETE
const deleteUrl = async (req, res, next) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOneAndDelete({ shortCode });
    // findOneAndDelete() returns deleted document when nothing matches returns null

    if (!url) {
      return res.status(404).json({
        error: "Short URL not found",
      });
    }

    res.json({
      message: "Short URL deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { shortenUrl, redirectUrl, getStats, deleteUrl, updateUrl };
