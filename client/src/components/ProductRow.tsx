import { TableCell, TableRow, IconButton } from "@mui/material";
import { ProductModel } from "../models/ProductModel";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { baseUrl } from "../utils/constants";

const ProductRow = ({ product,handleDelete,handleEdit }: { product: ProductModel ,handleDelete:(product:ProductModel)=>void,handleEdit:(product:ProductModel)=>void}) => {
  return (
    <TableRow>
      <TableCell style={{display:"flex",alignItems:"center",gap:"0.5rem"}}>
        <img alt="" src={baseUrl+product.imageurl} style={{width:"1.8rem",height:"1.8rem",borderRadius:"50%"}}  />
        <span> {product.name}</span></TableCell>
      <TableCell className="code_bar">{product.codebar ?? "N/A"}</TableCell>
      <TableCell>{product.price} DA</TableCell>
      <TableCell>{product.quantity ?? "N/A"}</TableCell>
      <TableCell align="center">
        <IconButton aria-label="edit" onClick={()=>handleEdit(product)}>
          <EditIcon />
        </IconButton>
        <IconButton aria-label="delete" onClick={()=>handleDelete(product)}>
          <DeleteIcon />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default ProductRow;
