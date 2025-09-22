import { CategoryModel } from "../models/CategoryModel";
import { ProductModel } from "../models/ProductModel";
import { baseUrl } from "../utils/constants";
import "./SellingProductRow.scss";
const SellingProductRow = ({product,category}:{product:ProductModel,category:CategoryModel}) => {
  return (
    <div className="selling__product__row">
      <div className="product__info">
        <div className="img" >
        <img src={baseUrl+product.imageurl} alt="" />
        </div>
        <div className="data">
          <h4>{product.name}</h4>
          <span className="price">{product.price}</span>
        </div>
      </div>
      <div className="quantity">
        <div>
          <span className="number">{product.quantity}</span>
          <span className="title">In stock</span>
        </div>
        <div>
        {category.name}
        </div>
      </div>
    </div>
  )
}

export default SellingProductRow
