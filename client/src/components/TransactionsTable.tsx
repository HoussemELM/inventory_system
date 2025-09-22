import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import "./TransactionsTable.scss";
import { TransactionModel } from "../models/TransactionModel";
const TransactionsTable = ({ transactions }: { transactions: TransactionModel[] }) => {
  return (
    <TableContainer component={Paper} className="transactions-table">
      <Table aria-label="Transactions History">
        <TableHead>
          <TableRow>
            <TableCell>#ID</TableCell>
            <TableCell>Quantity</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Date</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactions.map((transaction) => (
            <TableRow
              key={transaction.id}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell>{transaction.id}</TableCell>
              <TableCell>{transaction.items.length}</TableCell>
              <TableCell style={{color:transaction.type?"#28a745":"#dc3545",fontWeight:"600",fontSize:"1rem"}}>{transaction.totalPrice.toFixed(2)} DA</TableCell>
              <TableCell>
                {new Date(transaction.date).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
export default TransactionsTable;
