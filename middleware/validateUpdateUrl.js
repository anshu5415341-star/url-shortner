//if nothing is given mongoose will  do nothing
//but for user experience

const validateUpdateUrl=(req,res,next)=>{
    const {url , expiresIn} =req.body;

    if (url === undefined && expiresIn === undefined) {
        return res.status(400).json({
            error: "At least one field is required"
        });
    }
   
    if (url !== undefined) {
        try {
            new URL(url);
        } catch {
            return res.status(400).json({
                error: "Invalid URL"
            });
        }
    }

    if (expiresIn !== undefined) {
        if (!Number.isInteger(expiresIn) || expiresIn <= 0) {
            return res.status(400).json({
                error: "expiresIn must be a positive integer"
            });
        }
    }

    next();

};

module.exports = validateUpdateUrl;