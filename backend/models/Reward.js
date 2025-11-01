// backend/models/Reward.js
import { DataTypes } from 'sequelize';
import { sequelize } from '../db.js';

export const Reward = sequelize.define('Reward', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT },
  cost: { type: DataTypes.INTEGER, defaultValue: 0 }
});
