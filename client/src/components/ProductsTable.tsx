import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { ProductModel } from "../models/ProductModel";
import ProductRow from "./ProductRow";
import "./ProductsTable.scss";
const ProductsTable = ({ products,handleDelete,handleEdit }: { products: ProductModel[] ,handleDelete:(product:ProductModel)=>void,handleEdit:(product:ProductModel)=>void}) => {
  return (
    <TableContainer component={Paper} className="products__table">
      <Table aria-label="Products Table">
        <TableHead>
          <TableRow>
            <TableCell>Product</TableCell>
            <TableCell className="code_bar">Code Bar</TableCell>
            <TableCell>Unit Price</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell align="center">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((product) => (
            <ProductRow key={product.id} handleEdit={handleEdit} handleDelete={handleDelete} product={product} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default ProductsTable;