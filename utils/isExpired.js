const isExpired = (expiresAt) => {
    return expiresAt && expiresAt < new Date();
};

module.exports = isExpired;