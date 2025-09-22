import { useEffect, useState } from 'react';
import './EmployeesPage.scss';
import { UserModel } from '../models/UserModel';
import UserService from '../services/UserService';
import { CircularProgress, TextField } from '@mui/material';
import Chart from 'react-apexcharts';
import { SaleModel } from '../models/SaleModel';
import SaleService from '../services/SaleService';

// Helper function to initialize months with 0 sales
const initializeMonthlySales = () => {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ];
  return months.reduce((acc, month) => {
    acc[month] = 0;
    return acc;
  }, {} as { [key: string]: number });
};

const EmployeesPage = () => {
  const [employees, setEmployees] = useState<UserModel[]>([]);
  const [salesData, setSalesData] = useState<{ [key: number]: { [key: string]: number } }>({});
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      const emps = await UserService.getAllUsersByRole('employee');
      setEmployees(emps);

      const sales = await Promise.all(
        emps.map(async (emp) => {
          const sales: SaleModel[] = await SaleService.getSalesByUserId(emp.id);
          
          // Aggregate sales by month
          const monthlySales = initializeMonthlySales();
          sales.forEach(sale => {
            const month = new Date(sale.saleDate).toLocaleString('default', { month: 'short' });
            monthlySales[month] = (monthlySales[month] || 0) + sale.totalPrice;
          });
          
          return { employeeId: emp.id, monthlySales };
        })
      );

      const salesMap: { [key: number]: { [key: string]: number } } = {};
      sales.forEach(({ employeeId, monthlySales }) => {
        salesMap[employeeId] = monthlySales;
      });
      setSalesData(salesMap);
      setIsLoading(false);
    };

    fetchEmployees();
  }, []);

  const filteredEmployees = employees.filter(emp =>
    emp.fullname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.phone.includes(searchQuery)
  );

  if (isLoading) {
    return (
      <div className="loading-container">
        <CircularProgress />
      </div>
    );
  }

  return (
    <div className="employees-page">
      <div className="search-container">
        <TextField
          variant="outlined"
          label="Search by Name or Phone"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          fullWidth
          margin="normal"
        />
      </div>
      {filteredEmployees.map((employee) => {
        const employeeSales = salesData[employee.id] || initializeMonthlySales();

        return (
          <div className="employee-card" key={employee.id}>
            <header className="employee-header">
              <div className="name">
                <span className="avatar">{employee.fullname[0]}</span>
                <h3>{employee.fullname}</h3>
              </div>
              <p>Phone: {employee.phone}</p>
            </header>
            <div className="employee-sales">
              <Chart
                options={{
                  chart: {
                    id: `sales-chart-${employee.id}`,
                    toolbar: { show: false },
                  },
                  xaxis: {
                    categories: Object.keys(initializeMonthlySales()), // Ensure all months are represented
                    title: { text: 'Month' },
                  },
                  yaxis: {
                    title: { text: 'Sales Amount' },
                  },
                  theme: {
                    mode: 'light',
                  },
                }}
                series={[{
                  name: 'Sales',
                  data: Object.values(employeeSales),
                }]}
                type="bar"
                height={300}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default EmployeesPage;