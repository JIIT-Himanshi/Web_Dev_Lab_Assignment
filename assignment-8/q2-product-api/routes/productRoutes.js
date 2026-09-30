const express = require("express");

const router = express.Router();

let products = [];
let id = 1;

router.post("/", (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category) {
    return res.status(400).json({
      message: "Product name and category are required"
    });
  }

  if (price <= 0) {
    return res.status(400).json({
      message: "Price must be greater than 0"
    });
  }

  if (quantity < 0) {
    return res.status(400).json({
      message: "Quantity cannot be negative"
    });
  }

  const product = {
    id: id++,
    name,
    category,
    price,
    quantity
  };

  products.push(product);

  res.status(201).json({
    message: "Product created successfully",
    product
  });
});

router.get("/", (req, res) => {
  res.status(200).json(products);
});

router.get("/:id", (req, res) => {
  const product = products.find(
    (p) => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  res.status(200).json(product);
});

router.patch("/:id", (req, res) => {
  const product = products.find(
    (p) => p.id === Number(req.params.id)
  );

  if (!product) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  const { name, category, price, quantity } = req.body;

  if (price !== undefined && price <= 0) {
    return res.status(400).json({
      message: "Price must be greater than 0"
    });
  }

  if (quantity !== undefined && quantity < 0) {
    return res.status(400).json({
      message: "Quantity cannot be negative"
    });
  }

  if (name !== undefined) product.name = name;
  if (category !== undefined) product.category = category;
  if (price !== undefined) product.price = price;
  if (quantity !== undefined) product.quantity = quantity;

  res.status(200).json({
    message: "Product updated successfully",
    product
  });
});

router.delete("/:id", (req, res) => {
  const index = products.findIndex(
    (p) => p.id === Number(req.params.id)
  );

  if (index === -1) {
    return res.status(404).json({
      message: "Product not found"
    });
  }

  products.splice(index, 1);

  res.status(200).json({
    message: "Product deleted successfully"
  });
});

module.exports = router;