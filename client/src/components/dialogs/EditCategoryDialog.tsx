import React, { useState, ChangeEvent, FormEvent } from 'react';
import "./EditCategoryDialog.scss";
import { CategoryModel } from '../../models/CategoryModel';
import CategoryService from '../../services/CategoryService';
interface EditCategoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  category:CategoryModel | null
  handleSave:()=>Promise<void>
}

const EditCategoryDialog: React.FC<EditCategoryDialogProps> = ({ isOpen, onClose,category}) => {
  const [categoryName,setCategoryName] = useState<string>(category?.name||"")

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCategoryName(e.target.value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    CategoryService.updateCategory(category!.id||0,category!.name).then(()=>{onClose();setCategoryName("");}).catch((e)=>console.error(e));
  };
  return (
    <dialog className='edit-category-dialog' open={isOpen}>
      <form onSubmit={handleSubmit}>
        <h2>Edit Category</h2>

        <div className="form-group">
          <input
            type="text"
            id="name"
            name="name"
            placeholder='Category Name'
            value={categoryName}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="dialog-actions">
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </dialog>
  );
};
export default EditCategoryDialog;
