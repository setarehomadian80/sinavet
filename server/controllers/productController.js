// انجام دادن کار درخواست

const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../services/productService");

const getAllProducts = (req, res) => {
  res.json(getProducts());
};

const getSingleProduct = (req, res) => {
  const id = Number(req.params.id);
  const product = getProductById(id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

const addProduct = (req, res) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ message: "Name is required" });
  }

  const newProduct = createProduct(name);
  res.status(201).json(newProduct);
};

const editProduct = (req, res) => {
  const id = Number(req.params.id);
  const name = req.body;

  const updatedProduct = updateProduct(id, name);

  if (!updatedProduct) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(updatedProduct);
};

const removeProduct = (req, res) => {
  const id = Number(req.params.id);
  const deleted = deleteProduct(id);

  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(204).send();
};

module.exports = {
  getAllProducts,
  getSingleProduct,
  addProduct,
  editProduct,
  removeProduct,
};
