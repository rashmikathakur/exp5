const express = require('express');
const router = express.Router();
const catalogController = require('../controllers/catalogController');

router.post('/', catalogController.createCatalogProduct);
router.get('/', catalogController.getCatalogProducts);
router.get('/summary/aggregate', catalogController.getCatalogSummary);
router.post('/:id/reviews', catalogController.addReview);
router.patch('/:id/stock', catalogController.updateStock);

module.exports = router;
