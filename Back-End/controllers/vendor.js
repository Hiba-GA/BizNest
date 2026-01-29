const express = require("express");
const router = express.Router();

const VendorRequest = require("../models/VendorRequest");
const verifyToken = require('../middleware/verify-token');
const { sendVendorRequestToAdmin } = require("../utils/mailer.js");

const User = require('../models/user');
const Product = require('../models/product');
const Profile = require('../models/profile');


router.get("/request/latest", verifyToken, async (req, res) => {
  try {
    const latest = await VendorRequest.findOne({ userId: req.user._id }).sort({ createdAt: -1 });
    return res.json(latest || null);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error loading latest vendor request" });
  }
});


router.post("/request", verifyToken, async (req, res) => {
  try {
    const userId = req.user._id; 
    if (!userId) {
      return res.status(401).json({ message: "User not found in token" });
    }

    const { instagram, vendorName, aboutVendor } = req.body;

    if (!instagram || !vendorName || !aboutVendor) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const pending = await VendorRequest.findOne({userId: userId,status: "pending",});

    if (pending) {
      return res.status(400).json({ message: "You already have a pending request" });}

    const createdRequest = await VendorRequest.create({
      userId: userId, 
      instagram: instagram.trim(),
      vendorName: vendorName.trim(),
      aboutVendor: aboutVendor.trim(),
      status: "pending",
    });

    await sendVendorRequestToAdmin({
      userEmail: req.user.email,     
      userName: req.user.username,   
      instagram: createdRequest.instagram,
      vendorName: createdRequest.vendorName,
      aboutVendor: createdRequest.aboutVendor,
    });

    return res.status(201).json({
      message: "Vendor request submitted successfully",
      request: createdRequest,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Error submitting vendor request" });
  }
});

router.get("/", async (req, res) => {
  try {
    console.log('test')
    const vendors = await User.find({ role: "vendor" }).populate('profile');
    res.json(vendors);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/:vendorId/products", async (req, res) => {
  try {
    const vendorId = req.params.vendorId;
    const products = await Product.find({ owner: vendorId });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// all vendors
router.get("/vendors", async (req, res) => {
  try {
    const vendors = await User.find({ role: "vendor" }).select("_id username profile").populate('profile');
    res.json({ vendors });        
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch vendors" });
  }
});

// one vendor
router.get("/vendors/:vendorId", async (req, res) => {
  try {
    const vendor = await User.findById(req.params.vendorId).select("_id username avatar");
    if (!vendor) return res.status(404).json({ error: "Vendor not found" });
    res.json({ vendor });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch vendor" });
  }
});

// product of specific vendor
router.get("/vendors/:vendorId/products", async (req, res) => {
  try {
    const products = await Product.find({ owner: req.params.vendorId });
    res.json({ products });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

module.exports = router;

