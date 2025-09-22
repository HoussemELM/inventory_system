import React, { useState } from "react";
import { ProductModel } from "../../models/ProductModel";
import { baseUrl } from "../../utils/constants";
import "./CustomDropDown.scss";

interface CustomDropdownProps {
  options: ProductModel[];
  value: ProductModel | null;
  onChange: React.Dispatch<React.SetStateAction<ProductModel|null>>;
}

const CustomDropdown: React.FC<CustomDropdownProps> = ({ options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const handleSelect = (product: ProductModel) => {
    onChange(product);
    setIsOpen(false);
  };

  return (
    <div className="custom-dropdown">
      <div className="dropdown-header" onClick={() => setIsOpen(!isOpen)}>
        {value
          ? options.find(option => option.id === value.id)?.name || "Select an item"
          : "Select an item"}
      </div>
      {isOpen && (
        <div className="dropdown-list">
          {options.map((product) => (
            <div
              key={product.id}
              className="dropdown-item"
              onClick={() => handleSelect(product)}
            >
              <img src={baseUrl + product.imageurl} alt={product.name} />
              <span>{product.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CustomDropdown;
