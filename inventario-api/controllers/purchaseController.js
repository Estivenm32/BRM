// Lógica de compras    
const Purchase = require('../models/purchase');
const Product = require('../models/product');

exports.createPurchase = async (req, res) => {
  const { userId, products } = req.body;  // products es un arreglo con el id y la cantidad
  try {
    let totalPrice = 0;

    const productsInCart = [];
    for (const item of products) {
      const product = await Product.findByPk(item.productId);
      if (!product) return res.status(404).json({ message: `Producto con ID ${item.productId} no encontrado` });
      
      const quantity = item.quantity;
      const price = product.price;

      if (product.quantity < quantity) return res.status(400).json({ message: `Cantidad insuficiente para el producto ${product.name}` });

      product.quantity -= quantity;
      await product.save();

      totalPrice += price * quantity;

      productsInCart.push({ productId: product.id, quantity });
    }

    const purchase = await Purchase.create({ userId, totalPrice });
    await purchase.addProducts(productsInCart);

    res.status(201).json({ message: 'Compra realizada', purchase });
  } catch (error) {
    res.status(400).json({ message: 'Error al realizar la compra', error });
  }
};

exports.getPurchaseHistory = async (req, res) => {
  const { userId } = req.params;
  try {
    const purchases = await Purchase.findAll({
      where: { userId },
      include: [
        {
          model: Product,
          through: { attributes: ['quantity'] }
        }
      ]
    });
    res.status(200).json({ purchases });
  } catch (error) {
    res.status(400).json({ message: 'Error al obtener el historial de compras', error });
  }
};