import React, { useState, ChangeEvent, FormEvent } from 'react';
import "./AddCategoryDialog.scss";
interface AddCategoryDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => Promise<any>;
  handleSave:()=>Promise<void>
}

const AddCategoryDialog: React.FC<AddCategoryDialogProps> = ({ isOpen, onClose, onSave,handleSave }) => {
  const [categoryName,setCategoryName] = useState<string>("")

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCategoryName(e.target.value);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(categoryName).then(()=>{handleSave().then(()=>{setCategoryName("");onClose();}).catch((e)=>console.error(e));})
  };
  return (
    <dialog className='add-category-dialog' open={isOpen}>
      <form onSubmit={handleSubmit}>
        <h2>Add New Category</h2>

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
export default AddCategoryDialog;
