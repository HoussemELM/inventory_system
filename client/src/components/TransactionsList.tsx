import { TransactionModel } from "../models/TransactionModel";
import "./TransactionsList.scss";

const TransactionsList = ({ transactions }: { transactions: TransactionModel[] }) => {
  return (
    <div className="transactions-list">
      {transactions.map((transaction) => (
        <TransactionListItem key={transaction.id} transaction={transaction} />
      ))}
    </div>
  );
}

const TransactionListItem = ({ transaction }: { transaction: TransactionModel }) => {
  return (
    <div className="transaction-list-item">
      <div className="transaction-info">
        <h3 className="transaction-header">Saled {transaction.items.length} {transaction.items.length==1?"item":"items"}</h3>
        <p className="transaction-date">{new Date(transaction.date).toLocaleDateString()}</p>
        <p className="transaction-amount">${transaction.totalPrice.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default TransactionsList;
