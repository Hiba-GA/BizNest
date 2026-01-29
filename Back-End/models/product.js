const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    images: {
      type: [String],
      required: true
    },

    price: {
      type: Number,
      required: true,
      min:0
    },

    salePrice: {
      type: Number,
      default: null
    },

    quantity: {
      type: Number,
      default: 0,
      min:0
    },

    category: {
      type: String, 
      required: true,
      trim: true
    },

    attributes: {
      type: Map,
      of: String
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active"
    },

    sku: {
      type: String,
      unique: true,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
