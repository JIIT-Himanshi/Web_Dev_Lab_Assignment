function validateProduct(req, res, next) {
    const { name, price } = req.body;

    if (
        typeof name !== 'string' ||
        name.trim() === '' ||
        price === undefined ||
        price === null ||
        price === ''
    ) {
        return res.status(400).json({
            message: 'Product name and price are required'
        });
    }

    next();
}

module.exports = validateProduct;