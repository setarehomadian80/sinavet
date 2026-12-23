
const productService = require("../services/productService");

// ==========================================
// 1. Get All Products
// ==========================================

const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getProducts();

    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 2. Get Product By ID
// ==========================================

const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await productService.getProductById(id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 3. Get Product By Slug
// ==========================================

const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const product = await productService.getProductBySlug(slug);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 4. Get Products By Category ID
// ==========================================

const getProductsByCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;

    if (!isValidId(categoryId)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const products =
      await productService.getProductsByCategory(categoryId);

    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 5. Get Products By Category Href
// ==========================================

const getProductsByCategoryHref = async (req, res) => {
  try {
    const { href } = req.query;

    if (typeof href !== "string" || !href.trim()) {
      return res.status(400).json({
        message: "Category href is required",
      });
    }

    const products =
      await productService.getProductsByCategoryHref(href);

    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 6. Create Product
// ==========================================

const addProduct = async (req, res) => {
  try {
    const data = req.body;

    if (!isValidBody(data)) {
      return res.status(400).json({
        message: "Invalid request body",
      });
    }

    const validationError = validateProduct(data, true);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const newProduct =
      await productService.createProduct(data);

    res.status(201).json(newProduct);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 7. Update Product
// ==========================================

const editProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    if (!isValidBody(data) || !Object.keys(data).length) {
      return res.status(400).json({
        message: "Update data is required",
      });
    }

    const validationError = validateProduct(data);

    if (validationError) {
      return res.status(400).json({
        message: validationError,
      });
    }

    const updatedProduct =
      await productService.updateProduct(id, data);

    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(updatedProduct);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 8. Delete Product
// ==========================================

const removeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const deleted = await productService.deleteProduct(id);

    if (!deleted) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(204).send();
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 9. Search Products
// ==========================================

const searchProducts = async (req, res) => {
  try {
    const { search } = req.query;

    if (typeof search !== "string" || !search.trim()) {
      return res.status(400).json({
        message: "Search keyword is required",
      });
    }

    const products =
      await productService.searchProducts(search.trim());

    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 10. Get Discounted Products
// ==========================================

const getDiscountedProducts = async (req, res) => {
  try {
    const products =
      await productService.getDiscountedProducts();

    res.status(200).json(products);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 11. Filter, Sort and Pagination
// ==========================================

const getFilteredProducts = async (req, res) => {
  try {
    const filters = req.query;

    const result =
      await productService.filterProducts(filters);

    res.status(200).json(result);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 12. Get Brands
// ==========================================

const getBrands = async (req, res) => {
  try {
    const brands = await productService.getBrands();

    res.status(200).json(brands);
  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// 13. Get Amazing Deals
// ==========================================


const getAmazingDeals = async (req, res) => {
  try {
    const { page = 1, limit = 5 } = req.query;

    if (
      !isValidId(page) ||
      !isValidId(limit) ||
      Number(limit) > 30
    ) {
      return res.status(400).json({
        message: "Invalid pagination parameters",
      });
    }

    const products = await productService.getAmazingDeals({
      page: Number(page),
      limit: Number(limit),
    });

    res.status(200).json(products);

  } catch (error) {
    handleError(res, error);
  }
};

// ==========================================
// Validation Helpers
// ==========================================

const isValidId = (id) => {
  return (
    /^\d+$/.test(String(id)) &&
    Number.isSafeInteger(Number(id)) &&
    Number(id) > 0
  );
};

const isValidBody = (data) => {
  return (
    data !== null &&
    typeof data === "object" &&
    !Array.isArray(data)
  );
};

const isValidPrice = (price) => {
  return (
    (typeof price === "number" ||
      (typeof price === "string" && /^\d+$/.test(price))) &&
    Number.isSafeInteger(Number(price)) &&
    Number(price) >= 0
  );
};

const validateProduct = (data, isCreate = false) => {
  if (isCreate || data.name !== undefined) {
    if (
      typeof data.name !== "string" ||
      !data.name.trim()
    ) {
      return "Product name is required";
    }
  }

  if (isCreate || data.slug !== undefined) {
    if (
      typeof data.slug !== "string" ||
      !data.slug.trim()
    ) {
      return "Product slug is required";
    }
  }

  if (isCreate || data.price !== undefined) {
    if (!isValidPrice(data.price)) {
      return "Invalid product price";
    }
  }

  if (
    data.discount_price !== undefined &&
    data.discount_price !== null
  ) {
    if (!isValidPrice(data.discount_price)) {
      return "Invalid discount price";
    }

    if (
      data.price !== undefined &&
      Number(data.discount_price) >= Number(data.price)
    ) {
      return "Discount price must be less than product price";
    }
  }

  if (isCreate || data.category_ids !== undefined) {
    if (
      !Array.isArray(data.category_ids) ||
      !data.category_ids.length ||
      !data.category_ids.every(isValidId)
    ) {
      return "At least one valid category is required";
    }
  }

  return null;
};

// ==========================================
// Error Handler
// ==========================================

const handleError = (res, error) => {
  console.error(error);

  // Duplicate value
  if (error.code === "23505") {
    return res.status(409).json({
      message: "Product slug already exists",
    });
  }

  // Foreign key violation
  if (error.code === "23503") {
    return res.status(409).json({
      message: "Invalid category or related records exist",
    });
  }

  // Invalid data type or out-of-range value
  if (
    error.code === "22P02" ||
    error.code === "22003" ||
    error.code === "22001" ||
    error.code === "23502" ||
    error.code === "23514"
  ) {
    return res.status(400).json({
      message: "Invalid input data",
    });
  }

  return res.status(500).json({
    message: "Internal server error",
  });
};

// ==========================================
// Exports
// ==========================================

module.exports = {
  getAllProducts,
  getSingleProduct,
  getProductBySlug,
  getProductsByCategory,
  getProductsByCategoryHref,
  addProduct,
  editProduct,
  removeProduct,
  searchProducts,
  getDiscountedProducts,
  getFilteredProducts,
  getBrands,
  getAmazingDeals
};
