const express = require('express');
const { requireRole } = require('../middleware/auth');
const { users, transactions, logs } = require('../data/db');

const router = express.Router();
router.use(requireRole('admin'));

router.get('/users', (req, res) => {
  const safeUsers = users.map(({ passwordHash, ...user }) => user);
  res.json(safeUsers);
});

router.get('/metrics', (req, res) => {
  const totalUsers = users.length;
  const totalTransactions = transactions.length;
  const revenue = transactions.filter((tx) => tx.type === 'income').reduce((sum, tx) => sum + tx.amount, 0);
  const monthlyGrowth = users.length * 2;
  res.json({ totalUsers, totalTransactions, revenue, monthlyGrowth });
});

router.get('/logs', (req, res) => {
  res.json(logs.slice(0, 30));
});

module.exports = router;
