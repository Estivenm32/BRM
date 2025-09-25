// Modelo de compra
const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const Product = require('./product');
const User = require('./user');

const Purchase = sequelize.define('Purchase', {
  purchaseDate: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW
  },
  totalPrice: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});

// Relacionando compras con productos y usuarios  
Purchase.belongsTo(User, { foreignKey: 'userId' });
Purchase.belongsToMany(Product, { through: 'PurchaseProduct', foreignKey: 'purchaseId' });

module.exports = Purchase;