import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db';

// Routes Import කිරීම
import authRoutes from './routes/authRoutes';
import bookRoutes from './routes/bookRoutes';
import borrowRoutes from './routes/borrowRoutes';
import financeRoutes from './routes/financeRoutes';

// Environment variables configuration
dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json()); // JSON data receive කරන්න

// API Endpoints කනෙක්ට් කිරීම
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
app.use('/api/borrow', borrowRoutes);
app.use('/api/finance', financeRoutes);

// Simple Test Route
app.get('/', (req, res) => {
  res.send('Library Management System API is running smoothly... 🚀');
});

// Database එක කනෙක්ට් කරලා සර්වර් එක Start කිරීම
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // අපි කලින් ලියපු db.ts එක මෙතනදී call කරනවා
  await connectDB(); 
  
  app.listen(PORT, () => {
    console.log(`Server is running in development mode on port: ${PORT}`);
  });
};

startServer();