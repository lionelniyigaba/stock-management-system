const express = require('express');
const router = express.Router();

const { createStockOut, getStockOut, updateStockOut, deleteStockOut } = require('../controllers/StockOutController');

router.post('/', createStockOut);
router.get('/', getStockOut);
router.put('/:id', updateStockOut);
router.delete('/:id', deleteStockOut);

module.exports = router;