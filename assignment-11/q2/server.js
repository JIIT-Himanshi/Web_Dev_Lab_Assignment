const express = require('express');
const app = express();

app.use(express.json());

const validateProduct = require('./validateProduct');

let products = [];
let id = 1;

// POST: Add new product
app.post('/products', validateProduct, (req, res) => {
    const { name, price } = req.body;

    const product = {
        id: id++,
        name: name.trim(),
        price
    };

    products.push(product);

    res.status(201).json({
        message: 'Product added successfully',
        product
    });
});

// PATCH: Update existing product
app.patch('/products/:id', validateProduct, (req, res) => {
    const product = products.find(
        p => p.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: 'Product not found'
        });
    }

    const { name, price } = req.body;

    product.name = name.trim();
    product.price = price;

    res.status(200).json({
        message: 'Product updated successfully',
        product
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});