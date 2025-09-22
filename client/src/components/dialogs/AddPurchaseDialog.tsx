import { useState } from "react";
import "./AddPurchaseDialog.scss";
import { ProductModel } from "../../models/ProductModel";
import CustomDropdown from "../input/CustomDropDown";
import { baseUrl } from "../../utils/constants";
import PurchaseService from "../../services/PurchaseService";
import { PurchaseModel } from "../../models/PurchaseModel";

const AddPurchaseDialog = ({ open, onClose, products,handleSave }: { open: boolean; onClose: () => void; products: ProductModel[] ,handleSave:()=>Promise<void>}) => {
  const [selectedItem, setSelectedItem] = useState<ProductModel | null>(null);
  const [itemsAdded, setItemsAdded] = useState<ProductModel[]>([]);

  const handleAddItem = () => {
    if (selectedItem) {
      const existingItem = itemsAdded.find(item => item.id === selectedItem.id);
      if (existingItem) {
        setItemsAdded(itemsAdded.map(item => item.id === selectedItem.id 
          ? { ...item, quantity: item.quantity! + 1 }
          : item
        ));
      } else {
        setItemsAdded([...itemsAdded, {...selectedItem,quantity:1}]);
      }
      setSelectedItem(null);
    }
  };

  const handleQuantityChange = (productId: number, amount: number) => {
    setItemsAdded(itemsAdded.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.max(item.quantity! + amount, 1) }
        : item
    ));
  };

  const handleRemoveItem = (productId: number) => {
    setItemsAdded(itemsAdded.filter(item => item.id !== productId));
  };

  const handlePurchase = () => {
    const purchase :PurchaseModel = {id:"",purchaseDate:new Date(),purchaseItems:itemsAdded,totalPrice:itemsAdded.map((e)=>e.quantity!*e.price).reduce((p,c)=>p+c)}
    PurchaseService.addPurchase(purchase).then(()=>{
      handleSave().then(()=>{
    onClose();
      })
    })
  };

  return (
    <dialog open={open} className="add-purchase">
      <div className="dialog-content">
        <h2>Add Purchase</h2>
        <div className="select-item">
          <CustomDropdown options={products} value={selectedItem} onChange={setSelectedItem} />
          <button onClick={handleAddItem}>Add Item</button>
        </div>
        <div className="items-added">
          <h3>Items Added</h3>
          <ul>
            {itemsAdded.map((item) => (
              <li key={item.id}>
                <img width={30} height={30} src={baseUrl+item.imageurl} alt="" />
                <span>{products.find(product => product.id === item.id)?.name || "Unknown"}</span>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => handleQuantityChange(item.id, Number(e.target.value) - item.quantity!)}
                />
                <button onClick={() => handleQuantityChange(item.id, 1)}>+</button>
                <button onClick={() => handleQuantityChange(item.id, -1)}>-</button>
                <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
        </div>
        <div className="actions">
          <button className="btn" onClick={handlePurchase}>Purchase</button>
          <button className="btn close" onClick={onClose}>Close</button>
        </div>
      </div>
    </dialog>
  );
};

export default AddPurchaseDialog;
