const express = require('express');
const app = express();

const isAdmin = require('./isAdmin');

app.get('/admin', isAdmin, (req, res) => {
    res.status(200).json({
        message: 'Welcome Admin'
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});