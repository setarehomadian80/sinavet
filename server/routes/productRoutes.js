const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getSingleProduct,
  getProductBySlug,
  getProductsByCategory,
  getProductsByCategoryHref,
  searchProducts,
  getDiscountedProducts,
  getFilteredProducts,
  getBrands,
  addProduct,
  editProduct,
  removeProduct,
} = require("../controllers/productController");

// GET Products
router.get("/products", getAllProducts);

// GET Filtered Products
router.get("/products/filter", getFilteredProducts);

// GET Brands
router.get("/products/brands", getBrands);

// GET Discounted Products
router.get("/products/discounted", getDiscountedProducts);

// Search Products
router.get("/products/search", searchProducts);

// GET Products By Category ID
router.get("/products/category/:categoryId", getProductsByCategory);

// GET Products By Category Href
router.get("/products/category-href", getProductsByCategoryHref);

// GET Product By Slug
router.get("/products/slug/:slug", getProductBySlug);

// GET Product By ID
router.get("/products/:id", getSingleProduct);

// CREATE Product
router.post("/products", addProduct);

// UPDATE Product
router.put("/products/:id", editProduct);

// DELETE Product
router.delete("/products/:id", removeProduct);

module.exports = router;