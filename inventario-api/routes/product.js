// Rutas de productos  
const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/authMiddleware');

// Solo el Administrador puede crear, actualizar y eliminar productos
router.post('/create', authMiddleware, productController.createProduct);
router.put('/update/:id', authMiddleware, productController.updateProduct);
router.delete('/delete/:id', authMiddleware, productController.deleteProduct);

// Todos los usuarios pueden ver los productos
router.get('/', productController.getAllProducts);

module.exports = router;