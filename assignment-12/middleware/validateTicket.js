function validateTicket(req, res, next) {
    const { title, description, priority } = req.body;

    if (
        typeof title !== 'string' ||
        title.trim() === '' ||
        typeof description !== 'string' ||
        description.trim() === ''
    ) {
        return res.status(400).json({
            message: 'Title and description are required'
        });
    }

    if (!['Low', 'Medium', 'High'].includes(priority)) {
        return res.status(400).json({
            message: 'Priority must be Low, Medium or High'
        });
    }

    next();
}

module.exports = validateTicket;