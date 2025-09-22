import "./ProductPage.scss";
import { FaPlus } from "react-icons/fa";
import { BiBox, BiCategory } from "react-icons/bi";
import FilterDropDown from "../components/FilterDropDown";
import ProductsTable from "../components/ProductsTable";
import AddProductDialog from "../components/dialogs/AddProductDialog";
import { useEffect, useState } from "react";
import CategoriesTable from "../components/CategoriesTable";
import AddCategoryDialog from "../components/dialogs/AddCategoryDialog";
import CategoryService from "../services/CategoryService";
import { CategoryModel } from "../models/CategoryModel";
import { CircularProgress, Button } from "@mui/material";
import { ProductModel } from "../models/ProductModel";
import ProductService from "../services/ProductService";
import EditProductDialog from "../components/dialogs/EditProductDialog";
import EditCategoryDialog from "../components/dialogs/EditCategoryDialog";
import DeleteProductDialog from "../components/dialogs/DeleteProductDialog";
import DeleteCategoryDialog from "../components/dialogs/DeleteCategoryDialog";

const ProductTab = ({ handleOpen, categories, products, setSelectedCategory, handleEdit, handleDelete }: {
  products: ProductModel[],
  handleOpen: () => void,
  categories: CategoryModel[],
  setSelectedCategory: React.Dispatch<React.SetStateAction<CategoryModel | null>>,
  handleEdit: (product: ProductModel) => void,
  handleDelete: (product: ProductModel) => void
}) => {
  return (
    <div className="products">
      <section className="products__filter__section">
        <FilterDropDown setSelected={(n: CategoryModel | null) => setSelectedCategory(n)} categories={categories} />
        <input type="search" placeholder="Search Product" className="search-field" />
      </section>
      <section className="products__table">
        <header>
          <span>{products.length} product{products.length !== 1 ? 's' : ''}</span>
          <Button onClick={handleOpen} variant="contained" startIcon={<FaPlus />} className="add-button">
            <p>Add Product</p>
          </Button>
        </header>
        <ProductsTable products={products} handleEdit={handleEdit} handleDelete={handleDelete} />
      </section>
    </div>
  );
};

const CategoryTab = ({ handleOpen, categories, handleEdit, handleDelete }: {
  handleOpen: () => void,
  categories: CategoryModel[],
  handleEdit: (category: CategoryModel) => void,
  handleDelete: (category: CategoryModel) => void,
}) => {
  return (
    <div className="category">
      <section className="category__table">
        <header>
          <span>{categories.length} categor{categories.length !== 1 ? 'ies' : 'y'}</span>
          <Button onClick={handleOpen} variant="contained" startIcon={<FaPlus />} className="add-button">
            <p>Add Category</p>
          </Button>
        </header>
        <CategoriesTable categories={categories} handleEdit={handleEdit} handleDelete={handleDelete} />
      </section>
    </div>
  );
};

const ProductsPage = () => {
  const [currentTab, setCurrentTab] = useState<number>(0);
  const [isOpenAdd, setIsOpenAdd] = useState<boolean>(false);
  const [isOpenEdit, setIsOpenEdit] = useState<boolean>(false);
  const [isOpenDelete, setIsOpenDelete] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductModel | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<CategoryModel | null>(null);
  const [categories, setCategories] = useState<CategoryModel[]>([]);
  const [products, setProducts] = useState<ProductModel[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const handleOpenAdd = () => setIsOpenAdd(true);
  const handleCloseAdd = () => setIsOpenAdd(false);

  const handleOpenEdit = (product: ProductModel) => {
    setSelectedProduct(product);
    setIsOpenEdit(true);
  };
  const handleOpenDelete = (product: ProductModel) => {
    setSelectedProduct(product);
    setIsOpenDelete(true);
  };
  const handleOpenEditCategory = (category: CategoryModel) => {
    setSelectedCategory(category);
    setIsOpenEdit(true);
  };
  const handleOpenDeleteCategory = (category: CategoryModel) => {
    setSelectedCategory(category);
    setIsOpenDelete(true);
  };
  const handleCloseEdit = () => setIsOpenEdit(false);
  const handleCloseDelete = () => setIsOpenDelete(false);

  const fetchData = async () => {
    try {
      const [fetchedCategories, fetchedProducts] = await Promise.all([
        CategoryService.getAllCategories(),
        ProductService.getAllProducts()
      ]);
      setCategories(fetchedCategories);
      setProducts(fetchedProducts);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteProduct = async () => {
    if (selectedProduct) {
      try {
        await ProductService.deleteProduct(selectedProduct.id);
        fetchData();
      } catch (error) {
        console.error("Error deleting product:", error);
      } finally {
        handleCloseDelete();
      }
    }
  };

  const handleDeleteCategory = async () => {
    if (selectedCategory) {
      try {
        await CategoryService.deleteCategoryById(selectedCategory.id);
        fetchData();
      } catch (error) {
        console.error("Error deleting category:", error);
      } finally {
        handleCloseDelete();
      }
    }
  };
  const onSaveCategory = async(name:string)=>{
    try{
       await CategoryService.createCategory(name);
      await fetchData();
      }catch(error){
        console.error("Error creating category:", error);
        }

  }
  useEffect(() => {
    fetchData();
  }, []);

  return isLoading ? (
    <div className="loading-container">
      <CircularProgress />
    </div>
  ) : (
    <div className="products-page">
      <header className="tabs">
        <Button
          onClick={() => setCurrentTab(0)}
          className={`tab__button ${currentTab === 0 ? "active" : ""}`}
          startIcon={<BiBox />}
        >
          Products
        </Button>
        <Button
          onClick={() => setCurrentTab(1)}
          className={`tab__button ${currentTab === 1 ? "active" : ""}`}
          startIcon={<BiCategory />}
        >
          Categories
        </Button>
      </header>

      {currentTab === 0 ? (
        <>
          <AddProductDialog
            categories={categories}
            isOpen={isOpenAdd}
            onClose={handleCloseAdd}
            handleSave={fetchData}
          />
          <EditProductDialog
            isOpen={isOpenEdit}
            onClose={handleCloseEdit}
            product={selectedProduct!}
            handleSave={fetchData}
            categories={categories}
          />
          <DeleteProductDialog
            isOpen={isOpenDelete}
            onClose={handleCloseDelete}
            productId={selectedProduct?.id || 0}
            handleSave={fetchData}
            onConfirm={handleDeleteProduct}
          />
          <ProductTab
            products={products}
            categories={categories}
            setSelectedCategory={setSelectedCategory}
            handleOpen={handleOpenAdd}
            handleEdit={handleOpenEdit}
            handleDelete={handleOpenDelete}
          />
        </>
      ) : (
        <>
          <AddCategoryDialog
            isOpen={isOpenAdd}
            onClose={handleCloseAdd}
            handleSave={fetchData}
            onSave={onSaveCategory}
          />
          <EditCategoryDialog
            isOpen={isOpenEdit}
            onClose={handleCloseEdit}
            category={selectedCategory!}
            handleSave={fetchData}
          />
          <DeleteCategoryDialog
            isOpen={isOpenDelete}
            onClose={handleCloseDelete}
            category={selectedCategory!}
            handleSave={fetchData}
            onConfirm={handleDeleteCategory}
          />
          <CategoryTab
            categories={categories}
            handleOpen={handleOpenAdd}
            handleEdit={handleOpenEditCategory}
            handleDelete={handleOpenDeleteCategory}
          />
        </>
      )}
    </div>
  );
};

export default ProductsPage;
