import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import DashboardPage from "./pages/DashboardPage";
import ProductsPage from "./pages/ProductsPage";
import EmployeesPage from "./pages/EmployeesPage";
import TransactionsPage from "./pages/TransactionsPage";
import { useContext, useEffect, useState } from "react";
import AuthContext from "./providers/AuthProvider";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Appbar from "./components/Appbar";
import { CircularProgress } from "@mui/material";

const App = () => {
  const { isAuthenticated, isAdmin } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Replace with your authentication checking logic
        await new Promise((resolve) => setTimeout(resolve, 1000)); // 1-second delay
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <div className="center"><CircularProgress/></div>; 
  }

  return isAuthenticated ? (
    <main>
      <Sidebar />
      <div className="page">
        <Appbar />
        <div className="screen">
          <Routes>
            {isAdmin && <Route path="/" element={<DashboardPage />} />}
            <Route path="/products" element={<ProductsPage />} />
            {isAdmin && <Route path="/employees" element={<EmployeesPage />} />}
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="*" element={<Navigate to={`${isAdmin ? "/" : "/products"}`} replace />} />
          </Routes>
          <div className="sized-box" style={{ height: 30 }}></div>
        </div>
      </div>
    </main>
  ) : (
    <main className="authentications">
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </main>
  );
}
export default App;
