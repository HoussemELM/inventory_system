const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');


const dashboardRouter = require('./src/routes/DashboardRouter');
const userRouter = require('./src/routes/UserRouter');
const productRouter = require('./src/routes/ProductRouter');
const categoryRouter = require('./src/routes/CategoryRouter');
const { testDatabaseConnection } = require('./initdb');
dotenv.config();
const app = express();
testDatabaseConnection();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({
  origin: '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
}));
app.use('/static', express.static(path.join(__dirname, 'public')));
app.use('/dashboard', dashboardRouter);
app.use('/user', userRouter);
app.use('/product', productRouter);
app.use('/category', categoryRouter);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port http://localhost:${PORT}`);
});
