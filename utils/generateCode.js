const generateCode = (length = 6) => {
    // default value of length is 6
    const characters =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let code = "";

    for (let i = 0; i < length; i++) {
        const index = Math.floor(Math.random() * characters.length);
        code += characters[index];
    }

    return code;
};

module.exports = generateCode;