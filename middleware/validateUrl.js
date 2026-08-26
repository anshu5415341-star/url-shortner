const validateUrl = (req, res, next) => {
  const { url, expiresIn,customCode } = req.body;

  if (!url) {
    return res.status(500).json({
      error: "URL is required",
    });
  }

  try {
    new URL(url); // JS URL object => Throws an error if the URL is invalid
  } catch {
    return res.status(500).json({
      error: "Invalid URL",
    });
  }

  if (expiresIn !== undefined) {
    if (!Number.isInteger(expiresIn) || expiresIn <= 0) {
      return res.status(400).json({
        error: "expiresIn must be a positive integer",
      });
    }
  }

  if (customCode !== undefined) {
    if (
      typeof customCode !== "string" ||
      customCode.length < 3 ||
      customCode.length > 20
    ) {
      return res.status(400).json({
        error: "customCode must be 3-20 characters",
      });
    }

    //Regex (Regular Expression) is a pattern used to search, check, or manipulate text.
    //  /^[a-zA-Z0-9]+$/ ^ → start of string,
    // [a-zA-Z0-9] → letters a-z, A-Z, or numbers 0-9 ,
    // + → one or more characters
    // $ → end of string

    if (!/^[A-Za-z0-9_-]+$/.test(customCode)) {
      return res.status(400).json({
        error: "customCode can contain only letters, numbers, _ and -",
      });
    }
  }

  const reservedCodes = ["stats", "shorten"];

  if (
    customCode !== undefined &&
    reservedCodes.includes(customCode.toLowerCase())
  ) {
    return res.status(400).json({
      error: "This custom code is reserved",
    });
  }
  next();
};

module.exports = validateUrl;
