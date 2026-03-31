const express = require('express');
const router = express.Router();

const sparePartController = require('../controllers/sparePartController');

router.post('/', sparePartController.createSpareParts);

module.exports = router;