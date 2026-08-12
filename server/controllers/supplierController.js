const { Supplier, Product } = require('../models');

function validateSupplier(body) {
  const errors = {};
  if (!body.name || !body.name.trim()) errors.name = 'Supplier name is required.';
  if (!body.contactEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.contactEmail)) {
    errors.contactEmail = 'A valid contact email is required.';
  }
  if (!body.phone || !body.phone.trim()) errors.phone = 'Phone number is required.';
  return errors;
}

// GET /api/suppliers
exports.getAll = async (req, res) => {
  try {
    const suppliers = await Supplier.findAll({ order: [['name', 'ASC']] });
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch suppliers.', error: err.message });
  }
};

// GET /api/suppliers/:id
exports.getOne = async (req, res) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id, { include: Product });
    if (!supplier) return res.status(404).json({ message: 'Supplier not found.' });
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch supplier.', error: err.message });
  }
};

// POST /api/suppliers
exports.create = async (req, res) => {
  const errors = validateSupplier(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  try {
    const supplier = await Supplier.create(req.body);
    res.status(201).json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Failed to create supplier.', error: err.message });
  }
};

// PUT /api/suppliers/:id
exports.update = async (req, res) => {
  const errors = validateSupplier(req.body);
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found.' });
    await supplier.update(req.body);
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ message: 'Failed to update supplier.', error: err.message });
  }
};

// DELETE /api/suppliers/:id
exports.remove = async (req, res) => {
  try {
    const supplier = await Supplier.findByPk(req.params.id);
    if (!supplier) return res.status(404).json({ message: 'Supplier not found.' });
    await supplier.destroy();
    res.json({ message: 'Supplier deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete supplier.', error: err.message });
  }
};
