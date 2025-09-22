const productRouter = require("express").Router();
const multer = require("multer");
const {getAllProductsByCategory,getAllProducts,deleteProductById,createProduct,updateProduct} = require("../controllers/ProductController");
const {
  getAllProductsByCategoryMiddleware,
  deleteProductByIdMiddleware,
  createProductMiddleware,
  updateProductMiddleware
} = require("../middlewares/ProductMiddleware");
const { verifyJwt } = require("../middlewares/UserMiddleware");
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'public/'); 
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname); 
  }
});
const upload = multer({ storage: storage });
productRouter.get("/", verifyJwt, getAllProducts);
productRouter.get("/:categoryId", verifyJwt, getAllProductsByCategoryMiddleware, getAllProductsByCategory);
productRouter.delete("/delete/:id", verifyJwt, deleteProductByIdMiddleware, deleteProductById);
productRouter.post(
    "/create",
    verifyJwt,
    upload.single('image'),
    createProductMiddleware,
    createProduct 
  );
productRouter.put("/update/:id", verifyJwt, updateProductMiddleware, upload.single('image'), updateProduct);
module.exports = productRouter;