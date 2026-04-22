const mongoose = require('mongoose');
const CatalogProduct = require('../models/CatalogProduct');

exports.createCatalogProduct = async (req, res, next) => {
  try {
    const product = await CatalogProduct.create(req.body);
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.getCatalogProducts = async (req, res, next) => {
  try {
    const products = await CatalogProduct.find().sort({ createdAt: -1 });
    res.json({ success: true, count: products.length, data: products });
  } catch (error) {
    next(error);
  }
};

exports.addReview = async (req, res, next) => {
  try {
    const product = await CatalogProduct.findById(req.params.id);
    if (!product) {
      const err = new Error('Catalog product not found');
      err.statusCode = 404;
      throw err;
    }

    product.reviews.push({
      userId: req.body.userId || new mongoose.Types.ObjectId(),
      rating: req.body.rating,
      comment: req.body.comment
    });

    await product.save();
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.updateStock = async (req, res, next) => {
  try {
    const { sku, quantityChange } = req.body;
    const product = await CatalogProduct.findById(req.params.id);
    if (!product) {
      const err = new Error('Catalog product not found');
      err.statusCode = 404;
      throw err;
    }

    await product.updateVariantStock(sku, quantityChange);
    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

exports.getCatalogSummary = async (req, res, next) => {
  try {
    const summary = await CatalogProduct.aggregate([
      { $unwind: '$variants' },
      {
        $group: {
          _id: '$category',
          totalProducts: { $addToSet: '$_id' },
          totalVariants: { $sum: 1 },
          avgVariantPrice: { $avg: '$variants.price' },
          totalStock: { $sum: '$variants.stock' }
        }
      },
      {
        $project: {
          _id: 0,
          category: '$_id',
          totalProducts: { $size: '$totalProducts' },
          totalVariants: 1,
          avgVariantPrice: { $round: ['$avgVariantPrice', 2] },
          totalStock: 1
        }
      },
      { $sort: { category: 1 } }
    ]);

    res.json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};
