const fn = (asyncFunction) => {
    return (req, res, next) => {
        asyncFunction(req, res, next).catch(next);
    };
};

module.exports = fn;
