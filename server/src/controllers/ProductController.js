const Product = require("../models/ProductModel");

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const getAllProductsByCategory = async (req, res) => {
  const { categoryId } = req.params;
  try {
    const products = await Product.getAllProductsByCategory(categoryId);
    res.status(200).json(products);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
const createProduct = async (req, res) => {
  const { name, price, categoryId,codebar } = req.body;
  const imageUrl = req.file ? `/static/${req.file.filename}` : null;

  try {
    const product = await Product.createProduct(name, price, imageUrl,codebar, categoryId);
    res.status(201).json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
const updateProduct = async (req, res) => {
  const { name, price, categoryId ,codebar} = req.body;
  const { id } = req.params;
  const imageUrl = req.file ? `/static/${req.file.filename}` : req.body.imageUrl; // If no new image uploaded
  try {
    const product = await Product.updateProduct(id, name, price, imageUrl,codebar, categoryId);
    res.status(201).json(product);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};
const deleteProductById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await Product.deleteProductById(id);
    res.status(202).json(result);
  } catch (err) {
    res.status(501).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getAllProducts,
  getAllProductsByCategory,
  deleteProductById,
  createProduct,
  updateProduct
};
