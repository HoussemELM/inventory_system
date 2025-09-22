import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from "@mui/material";
import { BiPointer } from "react-icons/bi";
import CategoryRow from "./CategoryRow";
import { CategoryModel } from "../models/CategoryModel";
import "./CategoriesTable.scss";

const CategoriesTable = ({ categories ,handleEdit,handleDelete}: { categories: CategoryModel[],handleDelete:(category:CategoryModel)=>void,handleEdit:(category:CategoryModel)=>void }) => {
  return (
    <TableContainer component={Paper} className="category_table">
      <Table aria-label="Categories Table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Name</TableCell>
            <TableCell align="center">
              <BiPointer />
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.map((category) => (
            <CategoryRow key={category.id} handleEdit={handleEdit} handleDelete={handleDelete} category={category} />
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CategoriesTable;
