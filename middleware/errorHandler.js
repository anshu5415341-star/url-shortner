//Express recognizes it as error-handling middleware because of that first err parameter

const errorHandler = (err, req, res, next) => {
    console.log(err);

    res.status(500).json({
        error: err.message || "Internal Server Error"
    });
};

module.exports = errorHandler;