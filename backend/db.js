// backend/db.js
import { Sequelize } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

// ✅ Resolve current directory safely (important when using ES modules)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Initialize SQLite database
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, 'database.sqlite'),
  logging: false, // Disable SQL logging in console (set true for debugging)
});

// ✅ Test database connection
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ SQLite connected successfully!');
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
};
