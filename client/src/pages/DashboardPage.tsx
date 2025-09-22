import  { useEffect, useState, useMemo } from "react";
import "./DashboardPage.scss";
import { DashboardCardModel } from '../models/DashboardCardMode';
import DashboardCard from '../components/DashboardCard';
import { BiLogoMastercard } from "react-icons/bi";
import { FaUser } from "react-icons/fa";
import SellingProductRow from "../components/SellingProductRow";
import EmployeeRow from "../components/EmployeeRow";
import { ProductModel } from "../models/ProductModel";
import { CategoryModel } from "../models/CategoryModel";
import { UserModel } from "../models/UserModel";
import ProductService from "../services/ProductService";
import CategoryService from "../services/CategoryService";
import UserService from "../services/UserService";
import { CircularProgress } from "@mui/material";
import Chart from "react-apexcharts";
import { ApexOptions } from "apexcharts";
import { SaleSummaryModel } from "../models/SaleSummaryModel";
import { PurchaseSummaryModel } from "../models/PurchaseSummaryModel";
import SaleSummaryService from "../services/SaleSummaryService";
import PurchaseSummaryService from "../services/PurchaseSummaryService";
import { getAllDaysInMonth } from "../utils/functions";
import { FaBoxArchive } from "react-icons/fa6";
const DashboardPage = () => {
  const [dashboardData,setDashboardData] = useState<DashboardCardModel[]>(
    [
      { title: "Sales", total: 0, lastDayTotal: 0, percentage: 0 },
      { title: "Income", total: 0, lastDayTotal: 0, percentage: 0 },
      { title: "Purchases", total: 0, lastDayTotal: 0, percentage: 0 },
      { title: "Average", total: 0, lastDayTotal: 0, percentage: 0},
    ]
  );
  const [products, setProducts] = useState<ProductModel[]>([]);
  const [categories, setCategories] = useState<CategoryModel[]>([]);
  const [employees, setEmployees] = useState<UserModel[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [saleSummaries, setSaleSummaries] = useState<SaleSummaryModel[]>([]);
  const [purchaseSummaries, setPurchaseSummaries] = useState<PurchaseSummaryModel[]>([]);
  const currentDate = new Date()
  const previousDay = new Date(currentDate);
  previousDay.setDate(currentDate.getDate() - 1);
  const fetchData = async () => {
    const currentYear = currentDate.getFullYear();
    const currentMonth = currentDate.getMonth() + 1;
    const currentDay = currentDate.getDate() ;
    const previousYear = previousDay.getFullYear();
  const previousMonth = previousDay.getMonth() + 1; 
  const previousDayOfMonth = previousDay.getDate();
    try {
      const [categories, products, employees, salesummaries, purchasesummaries,salesummary,purchasesummary,previousSalesSummary,previousPurchaseSummary] = await Promise.all([
        CategoryService.getAllCategories(),
        ProductService.getAllProducts(),
        UserService.getAllUsersByRole("employee"),
        SaleSummaryService.getAllSaleSummariesByMonth(`${currentYear}-${currentMonth.toString().padStart(2, '0')}`),
        PurchaseSummaryService.getAllPurchaseSummaryByMonth(`${currentYear}-${currentMonth.toString().padStart(2, '0')}`),
        SaleSummaryService.getSaleSummaryByDate(`${currentYear}-${currentMonth.toString().padStart(2, '0')}-${currentDay}`),
        PurchaseSummaryService.getPurchaseSummaryByDate(`${currentYear}-${currentMonth.toString().padStart(2, '0')}-${currentDay}`),
        SaleSummaryService.getSaleSummaryByDate(`${previousYear}-${previousMonth}-${previousDayOfMonth}`),
        PurchaseSummaryService.getPurchaseSummaryByDate(`${previousYear}-${previousMonth}-${previousDayOfMonth}`),
      ]);

      setCategories(categories);
      setProducts(products);
      setEmployees(employees);
      setSaleSummaries(salesummaries);
      setPurchaseSummaries(purchasesummaries);
      
      return {salesummary,purchasesummary,previousPurchaseSummary,previousSalesSummary}
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchData().then((value) => {
      const {salesummary, purchasesummary, previousPurchaseSummary, previousSalesSummary}= value!;
      let sales, income, purchases, average;
      if (salesummary) {
        if (previousSalesSummary) {
          
          sales = {
            title: "Sales",
            total: salesummary.totalquantity,
            lastDayTotal: previousSalesSummary.totalquantity,
            percentage: ((salesummary.totalquantity - previousSalesSummary.totalquantity) / previousSalesSummary.totalquantity) * 100 || 0,
          };
  
          income = {
            title: "Income",
            total: salesummary.totalrevenue,
            lastDayTotal: previousSalesSummary.totalrevenue,
            percentage: ((salesummary.totalrevenue - previousSalesSummary.totalrevenue) / previousSalesSummary.totalrevenue) * 100 || 0,
          };
  
          average = {
            title: "Average",
            total: salesummary.totalrevenue/ salesummary.totalquantity,
            lastDayTotal: previousSalesSummary.totalrevenue/ previousSalesSummary.totalquantity,
            percentage: ((salesummary.totalrevenue/ salesummary.totalquantity - previousSalesSummary.totalrevenue/ previousSalesSummary.totalquantity) / previousSalesSummary.totalrevenue/ previousSalesSummary.totalquantity) * 100 || 0,
          };
        } else {
          // Default when there is no previous sales data
          sales = { title: "Sales", total: salesummary.totalquantity, lastDayTotal: 0, percentage: 100 };
          income = { title: "Income", total: salesummary.totalrevenue, lastDayTotal: 0, percentage: 100 };
          average = { title: "Average", total: salesummary.totalrevenue/salesummary.totalquantity, lastDayTotal: 0, percentage: 100 };
        }
      } else {
        // Default values when there is no current sales data
        sales = { title: "Sales", total: 0, lastDayTotal: 0, percentage: 0 };
        income = { title: "Income", total: 0, lastDayTotal: 0, percentage: 0 };
        average = { title: "Average", total: 0, lastDayTotal: 0, percentage: 0 };
      }
  
      if (purchasesummary) {
        if (previousPurchaseSummary) {
          // Calculate purchases based on the current and previous day's purchase data
          purchases = {
            title: "Purchases",
            total: purchasesummary.totalrevenue,
            lastDayTotal: previousPurchaseSummary.totalrevenue,
            percentage: ((purchasesummary.totalrevenue - previousPurchaseSummary.totalrevenue) / previousPurchaseSummary.totalrevenue) * 100 || 0,
          };
        } else {
          purchases = { title: "Purchases", total: purchasesummary.totalrevenue, lastDayTotal: 0, percentage: 100 };
        }
      } else {
        // Default values when there is no current purchase data
        purchases = { title: "Purchases", total: 0, lastDayTotal: 0, percentage: 0 };
      }
  
      // Update the dashboard data with the new values
      setDashboardData([sales, income, purchases, average]);
    });
  }, []);
  
  const generateDailyData = (data: SaleSummaryModel[], days: number[]) => {
    return days.map(day => {
      const entry = data.find(d => new Date(d.date).getDate() === day);
      return entry ? entry.totalrevenue : 0;
    });
  };
  const convertArray = (arr: number[], chunkSize: number) => {
    if (arr.length % chunkSize !== 0) {
      throw new Error("Array length must be a multiple of the chunk size");
    }
    const result = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      const chunk = arr.slice(i, i + chunkSize);
      const sum = chunk.reduce((acc, val) => acc + val, 0);
      result.push(sum);
    }
    return result;
  };
  
  const generateDailyPurchaseData = (data: PurchaseSummaryModel[], days: number[], chunkSize: number = 1) => {
    const dailyData = days.map(day => {
      const entry = data.find(d => new Date(d.date).getDate() === day);
      return entry ? entry.totalrevenue : 0;
    });
    return convertArray(dailyData, chunkSize);
  };
  const daysInMonth = getAllDaysInMonth(new Date().getFullYear(), new Date().getMonth() + 1);
const xAxisCategories = daysInMonth.filter(num => num % 3 === 0);
const paymentChartOptions: ApexOptions = useMemo(() => ({
  chart: {
    id: "payments-insights",
    toolbar: { show: true },
    zoom: { enabled: false },
  },
  xaxis: {
    categories: daysInMonth,
    labels: {
      style: {
        colors: '#6c757d',
      },
    },
  },
  yaxis: {
    title: {
      text: "Amount",
      style: {
        color: '#6c757d',
      },
    },
    labels: {
      
      style: {
        colors: '#6c757d',
      },
    },
  },
  stroke: {
    curve: 'smooth',
  },
  colors: ['#007bff'],
  dataLabels: {
    enabled: false,
  },
  grid: {
    borderColor: '#f1f1f1',
  },
  theme: {
    mode: "light",
  },
}), [daysInMonth]);

const revenueChartOptions: ApexOptions = useMemo(
  () => ({
    series: [
      {
        name: 'Revenue',
        data: generateDailyPurchaseData(purchaseSummaries, daysInMonth,3),
      },
    ],
    chart: {
      height: 350,
      type: 'bar',
    },
    plotOptions: {
      bar: {
        borderRadius: 10,
        dataLabels: {
          position: 'top',
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    xaxis: {
      categories: xAxisCategories,
      tickAmount: xAxisCategories.length,
      position: 'bottom',
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      crosshairs: {
        fill: {
          type: 'gradient',
          gradient: {
            colorFrom: '#D8E3F0',
            colorTo: '#BED1E6',
            stops: [0, 100],
            opacityFrom: 0.4,
            opacityTo: 0.5,
          },
        },
      },
      tooltip: {
        enabled: true,
      },
    },
    yaxis: {
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        show: true,
        formatter: (val: number) => `${val.toFixed(2)} DA`,
      },
    },
    title: {
      text: 'Total Revenue',
      floating: true,
      offsetY: 330,
      align: 'center',
      style: {
        color: '#444',
      },
    },
    colors: ['#5F57FF'],
    grid: {
      borderColor: '#f1f1f1',
      padding: {
        left: 10,
        right: 10,
      },
    },
    theme: {
      mode: 'light',
    },
  }),
  [purchaseSummaries]
);
  const renderSellingProductRow = (product: ProductModel, i: number) => (
    <SellingProductRow
      category={categories.find(c => c.id === product.categoryid)!}
      key={i}
      product={product}
    />
  );
  const renderEmployeeRow = (employee: UserModel) => (
    <EmployeeRow key={employee.id} employee={employee} />
  );
  if (isLoading) {
    return (
      <div className="loading-container">
        <CircularProgress />
      </div>
    );
  }
  return (
    <div className="dashboard">
      <div className="dashboard__cards">
        {dashboardData.map((data, key) => (
          <DashboardCard data={data} key={key} />
        ))}
      </div>

      <div className="dashboard__floats">
        <div className="dashboard__floats__card">
          <header>
            <span className="title">
              <BiLogoMastercard /> <span>Payments Insights</span>
            </span>
          </header>
          <div className="chart-container">
            <Chart
              options={paymentChartOptions}
              series={[{
                name: "Payments",
                data: generateDailyData(saleSummaries, daysInMonth),
              }]}
              type="line"
              height={250}
            />
          </div>
        </div>

        <div className="dashboard__floats__card">
          <header>
            <span className="title">
              <BiLogoMastercard /> <span>Total Revenue</span>
            </span>
          </header>
          <div className="chart-container">
            <Chart
              options={revenueChartOptions}
              series={revenueChartOptions.series}
              type="area"
              height={250}
            />
          </div>
        </div>
      </div>

      <div className="dashboard__stats">
        <div className="dashboard__stats__card">
          <header>
            <span className="title">
              <FaBoxArchive /> <span>Most Selling Products</span>
            </span>
          </header>
          <div className="stats__table">
            { products.length>0?products.map(renderSellingProductRow):<h3>No product Saled yet</h3>}
          </div>
        </div>

        <div className="dashboard__stats__card">
          <header>
            <span className="title">
              <FaUser /> <span>Employees</span>
            </span>
          </header>
          <div className="stats__table">
            {employees.length?employees.map(renderEmployeeRow):<h3>No Employee</h3>}
          </div>
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;
