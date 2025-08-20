import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import dbConnection from './config/dbConfig.js';
import allowanceRequestRoutes from './routes/allowanceRequestRoutes.js'; // 👈 import routes
import userRoutes from './routes/userRoute.js';
dotenv.config();
const app = express();

// DB Connection
dbConnection();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/allowance-requests", allowanceRequestRoutes);

app.get("/", (req, res) => {
  res.send("Allowance Request API is running...");
});

// Start server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(` Server is running on port ${PORT}`));
