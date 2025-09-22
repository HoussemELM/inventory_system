import { CategoryModel } from "../../models/CategoryModel";
import "./DeleteCategoryDialog.scss";
interface DeleteCategoryDialogType {
  onClose: () => void;
  isOpen: boolean;
  category: CategoryModel | null;
  onConfirm: () => Promise<void>;
  handleSave:()=>Promise<void>
}
const DeleteCategoryDialog = ({ onClose, isOpen, onConfirm, category }: DeleteCategoryDialogType) => {
  const handleConfirm = async () => {
    try {
      await onConfirm();
      onClose();
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };
  if (!isOpen) return null;
  return (
    <dialog open={isOpen} className="delete-category-dialog">
      <div className="dialog-header">Delete Category</div>
      <div className="dialog-body">
        Are you sure you want to delete category with ID: {category?.id || ""}?
      </div>
      <div className="dialog-footer">
        <button className="cancel" onClick={onClose}>
          Cancel
        </button>
        <button className="confirm" onClick={handleConfirm}>
          Confirm
        </button>
      </div>
    </dialog>
  );
};
export default DeleteCategoryDialog;
