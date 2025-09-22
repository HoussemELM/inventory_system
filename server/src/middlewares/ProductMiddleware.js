const createProductMiddleware = async (req, res, next) => {
    const { name, price, categoryId,codebar } = req.body;
    if (!name || !price || !categoryId || !codebar) {
      return res.status(400).json({ message: "All fields are required" });
    }
    next();
  };
  
  const updateProductMiddleware = async (req, res, next) => {
    const { name, price, categoryId,codebar } = req.body;
    const { id } = req.params;
    if (!id || !name || !price || !categoryId || !codebar) {
      return res.status(400).json({ message: "All fields are required" });
    }
    next();
  };
  
  const deleteProductByIdMiddleware = async (req, res, next) => {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({ message: "Product ID is required" });
    }
    next();
  };
  
  const getAllProductsByCategoryMiddleware = async (req, res, next) => {
    const { categoryId } = req.params;
    if (!categoryId) {
      return res.status(400).json({ message: "Category is required" });
    }
    next();
  };
  
  module.exports = {
    createProductMiddleware,
    updateProductMiddleware,
    deleteProductByIdMiddleware,
    getAllProductsByCategoryMiddleware
  };
  