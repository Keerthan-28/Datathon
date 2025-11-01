// backend/server.js
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { sequelize } from './db.js';  // import the db
import authRoutes from './routes/auth.js';
import mlRoutes from './routes/ml.js'; 

dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// -------------------
// Health check route
// -------------------
app.get('/', (req, res) => {
  res.send('🟢 Backend is running!');
});

// -------------------
// Connect and sync SQLite
// -------------------
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ SQLite connected!');
    await sequelize.sync({ alter: true });
    console.log('✅ Database synced');
    
    if (!process.env.JWT_SECRET) {
      console.warn('⚠️ JWT_SECRET not set in .env! Login will fail.');
    }

    app.listen(5000, () => console.log('🚀 Server running on port 5000'));
  } catch (err) {
    console.error('❌ Unable to connect to SQLite:', err);
  }
};

startServer();

// -------------------
// Routes
// -------------------
app.use('/api/auth', authRoutes);
// -------------------
// ML routes
// -------------------
app.use('/api/ml', mlRoutes);