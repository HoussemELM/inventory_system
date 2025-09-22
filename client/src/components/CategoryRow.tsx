import { TableCell, TableRow, IconButton } from "@mui/material";
import {  BiEdit, BiTrash } from "react-icons/bi";
import { CategoryModel } from "../models/CategoryModel";
import "./CategoryRow.scss";

const CategoryRow = ({ category,handleDelete,handleEdit }: { category: CategoryModel,handleDelete:(category:CategoryModel)=>void,handleEdit:(category:CategoryModel)=>void }) => {
  return (
    <TableRow className="category_row">
      <TableCell>{category.id}</TableCell>
      <TableCell>{category.name}</TableCell>
      <TableCell align="center">
        <IconButton aria-label="edit" className="action" onClick={()=>handleEdit(category)}>
          <BiEdit />
        </IconButton>
        <IconButton aria-label="delete" className="action" onClick={()=>handleDelete(category)}>
          <BiTrash />
        </IconButton>
      </TableCell>
    </TableRow>
  );
};

export default CategoryRow;
