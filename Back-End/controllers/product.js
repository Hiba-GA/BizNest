const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const verifyToken = require('../middleware/verify-token');
const optionalVerifyToken = require("../middleware/optional-verify-token");
const { isVendorOrAdmin, ownsProductOrAdmin } = require("../middleware/access-control");

// SKU
function generateSku() {
  return `BN-${Date.now().toString(36).toUpperCase()}`;
}

// =======================
// GET my products
// =======================
router.get('/my', verifyToken, isVendorOrAdmin, async (req, res) => {
  try {
    const currentUser = req.user;
    const myProducts = await Product
      .find({ owner: currentUser._id })
      .sort({ createdAt: -1 });

    res.status(200).json({ myProducts, currentUser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Failed to load products' });
  }
});

// =======================
// GET single product
// =======================
router.get('/:id', optionalVerifyToken, async (req, res) => {
  try {
    const foundProduct = await Product.findById(req.params.id);
    if (!foundProduct)
      return res.status(404).json({ message: "Product not found" });

    const currentUser = req.user;
    const isSignedIn = !!currentUser;
    const isAdmin = isSignedIn && currentUser.role === "admin";
    const isOwner =
      isSignedIn &&
      currentUser.role === "vendor" &&
      foundProduct.owner?.toString() === currentUser._id;

    res.status(200).json({
      foundProduct,
      currentUser,
      isOwner,
      isAdmin
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Failed to load product" });
  }
});

// =======================
// CREATE product
// =======================
router.post('/', verifyToken, isVendorOrAdmin, async (req, res) => {
  try {
    const currentUser = req.user;

    let images = [];
    if (req.body.images) {
      images = Array.isArray(req.body.images)
        ? req.body.images
        : [req.body.images];
    }

    if (images.length === 0) {
      return res.status(400).json({ error: "At least one image is required" });
    }

    const sku = generateSku();

    const createdProduct = await Product.create({
      owner: currentUser._id,
      name: req.body.name,
      description: req.body.description,
      images,
      price: Number(req.body.price),
      quantity: Number(req.body.quantity) || 0,
      category: req.body.category || "other",
      attributes: req.body.attributes || {},
      status: req.body.status || "active",
      sku
    });

    res.status(201).json({ createdProduct });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Failed to create product' });
  }
});

// =======================
// UPDATE product
// =======================
router.put(
  '/:id',
  verifyToken,
  isVendorOrAdmin,
  ownsProductOrAdmin,
  async (req, res) => {
    try {
      const updateData = {
      
  name: req.body.name,
  description: req.body.description,
  price: Number(req.body.price) || 0,
  quantity: Number(req.body.quantity) || 0, 
  status: req.body.status

      };

      if (req.body.images) {
        updateData.images = Array.isArray(req.body.images)
          ? req.body.images
          : [req.body.images];
      }

      const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      );

      res.status(200).json({ updatedProduct });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: 'Failed to update product' });
    }
  }
);

// =======================
// DELETE product
// =======================
router.delete(
  '/:id',
  verifyToken,
  isVendorOrAdmin,
  ownsProductOrAdmin,
  async (req, res) => {
    try {
      await Product.findByIdAndDelete(req.params.id);
      res.status(200).json({ message: 'Product deleted' });
    } catch (error) {
      console.log(error);
      res.status(500).json({ error: 'Failed to delete product' });
    }
  }
);

module.exports = router;
