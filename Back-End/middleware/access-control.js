const Product = require("../models/product");

function isAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin only" });
  next();
}

function isVendorOrAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const role = req.user.role;
  if (role === "vendor" || role === "admin") return next();

  return res.status(403).json({ message: "Vendor or Admin only" });
}

async function ownsProductOrAdmin(req, res, next) {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (req.user.role === "admin") return next();
  if (req.user.role === "vendor" && product.owner?.toString() === req.user._id?.toString()) 
    return next();

  return res.status(403).json({ message: "Not allowed" });
}

module.exports = {isAdmin, isVendorOrAdmin, ownsProductOrAdmin };