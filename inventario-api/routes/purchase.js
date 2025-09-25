// Rutas de compras
const express = require('express');
const router = express.Router();
const purchaseController = require('../controllers/purchaseController');
const authMiddleware = require('../middleware/authMiddleware');

// Los clientes pueden realizar compras y ver su historial
router.post('/create', authMiddleware, purchaseController.createPurchase);
router.get('/history/:userId', authMiddleware, purchaseController.getPurchaseHistory);

module.exports = router;