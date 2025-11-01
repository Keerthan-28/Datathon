// backend/models/Transaction.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Transaction = sequelize.define('Transaction', {
  userId: { type: DataTypes.INTEGER, allowNull: false },
  amount: { type: DataTypes.FLOAT, allowNull: false },
  type: { type: DataTypes.ENUM('income','expense'), allowNull: false },
  category: { type: DataTypes.STRING, allowNull: false },
  date: { type: DataTypes.DATE, allowNull: false }
});
