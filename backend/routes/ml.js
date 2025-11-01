// backend/routes/ml.js
import express from 'express';
import { spawn } from 'child_process';

const router = express.Router();

// POST /api/ml/credit
router.post('/credit', async (req, res) => {
  const { txn_count, avg_txn_amount, days_active } = req.body;

  // Call Python script with arguments
  const py = spawn('python', ['backend/ml_predict.py', txn_count, avg_txn_amount, days_active]);

  py.stdout.on('data', (data) => {
    res.json({ credit_score: parseFloat(data.toString()) });
  });

  py.stderr.on('data', (err) => {
    console.error(err.toString());
    res.status(500).json({ error: 'ML prediction failed' });
  });
});

// POST /api/ml/fraud
router.post('/fraud', async (req, res) => {
  const { txn_count, avg_txn_amount, days_active } = req.body;

  const py = spawn('python', ['backend/ml_predict_fraud.py', txn_count, avg_txn_amount, days_active]);

  py.stdout.on('data', (data) => {
    const val = parseInt(data.toString());
    res.json({ suspicious: val === 1 });
  });

  py.stderr.on('data', (err) => {
    console.error(err.toString());
    res.status(500).json({ error: 'Fraud prediction failed' });
  });
});

export default router;
