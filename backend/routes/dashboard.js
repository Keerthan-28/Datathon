// backend/routes/dashboard.js
import express from 'express';
import jwt from 'jsonwebtoken';
import { Transaction } from '../models/Transaction.js';
import { Reward } from '../models/Reward.js';
import { User } from '../models/User.js';
import dotenv from 'dotenv';
dotenv.config();

const router = express.Router();

// simple auth middleware:
const requireAuth = async (req, res, next) => {
  const auth = req.headers.authorization?.split(' ')[1];
  if (!auth) return res.status(401).json({ error: 'No token' });
  try {
    const decoded = jwt.verify(auth, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Credit score endpoint (mock)
router.get('/credit-score', requireAuth, async (req, res) => {
  // In real app compute from transactions; here return mock
  return res.json({
    score: 720,
    rank: 'Good',
    breakdown: {
      payment_history: 35,
      credit_utilization: 30,
      credit_history_length: 20,
      new_credit: 5,
      mix: 10
    },
    tips: ['Pay bills on time', 'Reduce credit utilization below 30%']
  });
});

// Transactions (mock + real)
router.get('/transactions', requireAuth, async (req, res) => {
  const t = await Transaction.findAll({ where: { userId: req.user.id }, limit: 50, order: [['date','DESC']] });
  if (t.length === 0) {
    // return mock sample if none
    return res.json([
      { id: 1, amount: 50000, type: 'income', category: 'Salary', date: new Date() },
      { id: 2, amount: 1500, type: 'expense', category: 'Groceries', date: new Date() },
      { id: 3, amount: 2000, type: 'expense', category: 'Utilities', date: new Date() }
    ]);
  }
  return res.json(t);
});

// AI tips
router.get('/ai-tips', requireAuth, (req, res) => {
  return res.json({
    tips: [
      { id: 1, title: 'Save 10% monthly', detail: 'Automate 10% of income to savings account' },
      { id: 2, title: 'Reduce subscriptions', detail: 'Review monthly subscriptions and cancel unused ones' }
    ]
  });
});

// Rewards
router.get('/rewards', requireAuth, async (req, res) => {
  const rewards = await Reward.findAll();
  return res.json(rewards.length ? rewards : [
    { id:1, title:'Mock Reward', description:'Mock reward item', cost:100 }
  ]);
});

export default router;