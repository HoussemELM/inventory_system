import "./DeleteProductDialog.scss";

interface DeleteProductDialogType {
  onClose: () => void;
  isOpen: boolean;
  onConfirm: () => Promise<void>;
  productId: number;
  handleSave:()=>Promise<void>
}

const DeleteProductDialog = ({ onClose, isOpen, onConfirm, productId ,handleSave}: DeleteProductDialogType) => {
  const handleConfirm = async () => {
    try {
      await onConfirm();
      await handleSave();
      onClose(); 
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  if (!isOpen) return null;

  return (
    <dialog open={isOpen} className="delete-product-dialog">
      <div className="dialog-header">Delete Product</div>
      <div className="dialog-body">
        Are you sure you want to delete product with ID: {productId}?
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

export default DeleteProductDialog;
