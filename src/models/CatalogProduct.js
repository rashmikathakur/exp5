const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5
    },
    comment: {
      type: String,
      trim: true,
      maxlength: 300
    }
  },
  { _id: false, timestamps: true }
);

const variantSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    color: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    }
  },
  { _id: false }
);

const catalogProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    description: {
      type: String,
      trim: true
    },
    brand: {
      type: String,
      trim: true,
      index: true
    },
    variants: {
      type: [variantSchema],
      validate: {
        validator: function (value) {
          return value && value.length > 0;
        },
        message: 'At least one variant is required'
      }
    },
    reviews: {
      type: [reviewSchema],
      default: []
    },
    avgRating: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

catalogProductSchema.index({ name: 'text', description: 'text', brand: 'text' });
catalogProductSchema.index({ category: 1, brand: 1 });
catalogProductSchema.index({ 'variants.sku': 1 }, { unique: true });

catalogProductSchema.methods.recalculateRating = function () {
  if (!this.reviews.length) {
    this.avgRating = 0;
  } else {
    const total = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.avgRating = Number((total / this.reviews.length).toFixed(2));
  }
  return this.avgRating;
};

catalogProductSchema.methods.updateVariantStock = async function (sku, quantityChange) {
  const variant = this.variants.find((item) => item.sku === sku.toUpperCase());

  if (!variant) {
    throw new Error('Variant not found');
  }

  const newStock = variant.stock + quantityChange;
  if (newStock < 0) {
    throw new Error('Insufficient stock for atomic stock update');
  }

  variant.stock = newStock;
  return this.save();
};

catalogProductSchema.pre('save', function (next) {
  this.recalculateRating();
  next();
});

module.exports = mongoose.model('CatalogProduct', catalogProductSchema);
