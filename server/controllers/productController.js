const { Product, Supplier } = require('../models');

function validateProduct(body) {
  const errors = {};
  if (!body.name || !body.name.trim()) errors.name = 'Product name is required.';

  if (body.price === undefined || body.price === '' || isNaN(body.price)) {
    errors.price = 'Price is required and must be a number.';
  } else if (Number(body.price) < 0) {
    errors.price = 'Price cannot be negative.';
  }

  if (body.quantity === undefined || body.quantity === '' || isNaN(body.quantity)) {
    errors.quantity = 'Quantity is required and must be a number.';
  } else if (Number(body.quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative.';
  }

  if (!body.supplierId) errors.supplierId = 'Supplier is required.';

  return errors;
}

// GET /api/products?search=&supplierId=
exports.getAll = async (req, res) => {
  try {
    const { search, supplierId } = req.query;
    const { Op } = require('sequelize');
    const where = {};
    if (search) where.name = { [Op.like]: `%${search}%` };
    if (supplierId) where.supplierId = supplierId;

    const products = await Product.findAll({
      where,
      include: Supplier,
      order: [['name', 'ASC']]
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch products.', error: err.message });
  }
};

// GET /api/products/:id
exports.getOne = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id, { include: Supplier });
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch product.', error: err.message });
  }
};

// POST /api/products
exports.create = async (req, res) => {
  const errors = validateProduct(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  try {
    const data = { ...req.body };
    if (req.file) data.imageUrl = `/uploads/${req.file.filename}`;
    const product = await Product.create(data);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create product.', error: err.message });
  }
};

// PUT /api/products/:id
exports.update = async (req, res) => {
  const errors = validateProduct(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });

    const data = { ...req.body };
    if (req.file) data.imageUrl = `/uploads/${req.file.filename}`;

    await product.update(data);
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update product.', error: err.message });
  }
};

// DELETE /api/products/:id
exports.remove = async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found.' });
    await product.destroy();
    res.json({ message: 'Product deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete product.', error: err.message });
  }
};
