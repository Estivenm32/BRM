// Lógica de productos     
const Product = require('../models/product');
const Purchase = require('../models/purchase');

exports.createProduct = async (req, res) => {
  const { batchNumber, name, price, quantity } = req.body;

  try {
    const product = await Product.create({ batchNumber, name, price, quantity });
    res.status(201).json({ message: 'Producto creado', product });
  } catch (error) {
    res.status(400).json({ message: 'Error al crear producto', error });
  }
};

exports.updateProduct = async (req, res) => {
  const { id } = req.params;
  const { batchNumber, name, price, quantity } = req.body;

  try {
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    product.batchNumber = batchNumber;
    product.name = name;
    product.price = price;
    product.quantity = quantity;

    await product.save();
    res.status(200).json({ message: 'Producto actualizado', product });
  } catch (error) {
    res.status(400).json({ message: 'Error al actualizar producto', error });
  }
};

exports.deleteProduct = async (req, res) => {
  const { id } = req.params;

  try {
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });

    await product.destroy();
    res.status(200).json({ message: 'Producto eliminado' });
  } catch (error) {
    res.status(400).json({ message: 'Error al eliminar producto', error });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll();
    res.status(200).json({ products });
  } catch (error) {
    res.status(400).json({ message: 'Error al obtener productos', error });
  }
};