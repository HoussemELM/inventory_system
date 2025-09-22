import React, { useState, ChangeEvent, FormEvent } from 'react';
import "./EditProductDialog.scss";
import ProductService from '../../services/ProductService';
import { CategoryModel } from '../../models/CategoryModel';
import { ProductModel } from '../../models/ProductModel';

interface EditProductDialogProps {
  isOpen: boolean;
  onClose: () => void;
  categories: CategoryModel[];
  handleSave: () => Promise<void>;
  product:ProductModel | null
}

const EditProductDialog: React.FC<EditProductDialogProps> = ({ isOpen, onClose,product ,categories, handleSave }) => {
  const [image, setImage] = useState<File | null>(null);
  const [name, setName] = useState<string>(product?.name || "");
  const [codebar, setCodebar] = useState<string>(product?.codebar || "");
  const [categoryId, setCategoryId] = useState<number | null>(product?.categoryid || null);
  const [price, setPrice] = useState<number | null>(product?.price || null);

  const handleCategoryChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedCategory = parseInt(e.target.value, 10);
    setCategoryId(selectedCategory);
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    // Ensure all required fields are filled
    if (!name || !price || !codebar || !categoryId) {
      alert("Please fill all fields.");
      return;
    }

    const formData = new FormData();
    formData.append('name', name);
    formData.append('categoryId', categoryId?.toString() || '');
    formData.append('price', price!.toString());
    formData.append('codebar', codebar);
    
    if (image) {
      formData.append('image', image);
    }

    ProductService.addProduct(formData)
      .then((response) => response.json())
      .then(() => {
        // Handle save and reset form
        handleSave().then(() => {
          onClose();
          resetForm();
        }).catch((error) => {
          console.error('Error while saving:', error);
        });
      })
      .catch((error) => {
        console.error('Error:', error);
      });
  };

  const resetForm = () => {
    setName("");
    setPrice(null);
    setCodebar("");
    setCategoryId(null);
    setImage(null);
  };

  return (
    <dialog className='add-product-dialog' open={isOpen}>
      <form onSubmit={handleSubmit}>
        <h2>Add New Product</h2>

        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            placeholder='Product Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <input
            type="number"
            id="price"
            name="price"
            placeholder='Price'
            value={price || ""}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
          />
        </div>
        <div className="form-group">
          <input
            type="text"
            id="codebar"
            name="codebar"
            placeholder='Code bar'
            value={codebar}
            onChange={(e) => setCodebar(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <select
            id="category"
            name="category"
            value={categoryId || ''}
            onChange={handleCategoryChange}
            required
          >
            <option value="" disabled>Select Category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
          />
        </div>

        <div className="dialog-actions">
          <button type="submit">Save</button>
          <button type="button" onClick={() => {
            onClose();
            resetForm();
          }}>Cancel</button>
        </div>
      </form>
    </dialog>
  );
};

export default EditProductDialog;
