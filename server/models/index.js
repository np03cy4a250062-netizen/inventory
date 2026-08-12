const sequelize = require('../config/db');
const User = require('./User');
const Supplier = require('./Supplier');
const Product = require('./Product');

Supplier.hasMany(Product, { foreignKey: 'supplierId', onDelete: 'CASCADE' });
Product.belongsTo(Supplier, { foreignKey: 'supplierId' });

module.exports = { sequelize, User, Supplier, Product };
