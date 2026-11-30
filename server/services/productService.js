let products = [
  { id: 1, name: "iPhone" },
  { id: 2, name: "Laptop" },
];

const getProducts = () => products;

const getProductById = (id) => {
  return products.find((product) => product.id === id);
};

const createProduct = (name) => {
  const newProduct = {
    id: products.length + 1,
    name,
  };

  products.push(newProduct);
  return newProduct;
};

const updateProduct = (id, name) => {
  const product = products.find((product) => product.id === id);

  if (!product) return null;

  product.name = name;
  return product;
};

const deleteProduct = (id) => {
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) return false;

  products.splice(index, 1);
  return true;
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};