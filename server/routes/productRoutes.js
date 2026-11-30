const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getSingleProduct,
  addProduct,
  editProduct,
  removeProduct,
} = require("../controllers/productController");

router.get("/products", getAllProducts);
router.get("/products/:id", getSingleProduct);
router.post("/products", addProduct);
router.put("/products/:id", editProduct);
router.delete("/products/:id", removeProduct);

module.exports = router;