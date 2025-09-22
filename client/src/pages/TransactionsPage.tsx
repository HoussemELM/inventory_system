import { BiCalendar, BiPurchaseTag } from "react-icons/bi";
import "./TransactionsPage.scss";
import { SaleModel } from "../models/SaleModel";
import TransactionsTable from "../components/TransactionsTable";
import { Button, TextField, Paper } from "@mui/material";
import { useEffect, useState } from "react";
import TransactionsList from "../components/TransactionsList";
import AddPurchaseDialog from "../components/dialogs/AddPurchaseDialog";
import { ProductModel } from "../models/ProductModel";
import ProductService from "../services/ProductService";
import { PurchaseModel } from "../models/PurchaseModel";
import SaleService from "../services/SaleService";
import PurchaseService from "../services/PurchaseService";
import { TransactionModel } from "../models/TransactionModel";
import SaleSummaryService from "../services/SaleSummaryService";
import PurchaseSummaryService from "../services/PurchaseSummaryService";
import { PurchaseSummaryModel } from "../models/PurchaseSummaryModel";
import { SaleSummaryModel } from "../models/SaleSummaryModel";

const TransactionsPage = () => {
  const [products, setProducts] = useState<ProductModel[]>([]);
  const [width, setWidth] = useState(window.innerWidth);
  const [sales, setSales] = useState<SaleModel[]>([]);
  const [purchases, setPurchases] = useState<PurchaseModel[]>([]);
  const [purchasesSummary, setPurchasesSummary] = useState<PurchaseSummaryModel | null>(null);
  const [salesSummary, setSalesSummary] = useState<SaleSummaryModel | null>(null);
  const [transactions, setTransactions] = useState<TransactionModel[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>((new Date()).toISOString().split('T')[0]);
  const [open, setOpen] = useState(false);
  async function fetchData() {
    try {
      const [product, sale, purchase,salesummary,purchasesummary] = await Promise.all([
        ProductService.getAllProducts(),
        SaleService.getAllSalesByDate(selectedDate),
        PurchaseService.getPurchaseByDate(selectedDate),
        SaleSummaryService.getSaleSummaryByDate(selectedDate),
        PurchaseSummaryService.getPurchaseSummaryByDate(selectedDate),
      ]);
      setProducts(product);
      setSales(sale);
      setPurchases(purchase);
      setSalesSummary(salesummary);
      setPurchasesSummary(purchasesummary);
    } catch (err) {
      console.error('Error fetching data:', err);
    }
  }
  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  useEffect(() => {
    function handleTransactions() {
      const tr: TransactionModel[] = [
        ...sales.map(sale => ({
          id: sale.id,
          date: sale.saleDate, // Ensure YYYY-MM-DD format
          totalPrice: sale.totalPrice,
          items: sale.saleItems,
          type: true
        })),
        ...purchases.map(purchase => ({
          id: purchase.id,
          date: purchase.purchaseDate, // Ensure YYYY-MM-DD format
          totalPrice: purchase.totalPrice,
          items: purchase.purchaseItems,
          type: false
        }))
      ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      
      setTransactions(tr);
    }

    handleTransactions();
  }, [sales, purchases]);
  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleDateChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedDate(event.target.value);
  };

  const handleClose = () => setOpen(false);

  const handleOpen = () => setOpen(true);

  const handleFilter = () => {
  };

  return (
    <div className="transactions-page">
      <AddPurchaseDialog products={products} onClose={handleClose} handleSave={fetchData} open={open} />
      <button onClick={handleOpen} className="floating-button">
        <BiPurchaseTag className="icon" /> <span>Purchase</span>
      </button>
      <header className="transactions-header">
        <h3>Transaction History</h3>
        <div className="header-controls">
          <TextField
            type="date"
            label="Select Date"
            variant="outlined"
            size="small"
            InputLabelProps={{
              shrink: true,
            }}
            value={selectedDate}
            onChange={handleDateChange}
          />
          <Button
            variant="contained"
            startIcon={<BiCalendar />}
            className="date-btn"
            onClick={handleFilter}
          >
            Filter by Date
          </Button>
        </div>
      </header>

      <Paper className="summary-section" elevation={2}>
        <div className="summary-item">
          <h4>Total Transactions</h4>
          <p>{sales.length + purchases.length}</p>
        </div>
        <div className="summary-item">
          <h4>Total Sales</h4>
          <p>{!salesSummary?0:salesSummary.totalrevenue.toFixed(2)} DA</p>
        </div>
        <div className="summary-item">
          <h4>Total Purchases</h4>
          <p>{!purchasesSummary?0:purchasesSummary.totalrevenue.toFixed(2)} DA</p>
        </div>
      </Paper>
      
      {width > 600 ? (
        <TransactionsTable transactions={transactions} />
      ) : (
        <TransactionsList transactions={transactions} />
      )}
    </div>
  );
};
export default TransactionsPage;
