const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { transactions } = require('../data/db');

const router = express.Router();

router.get('/', (req, res) => {
  const userTransactions = transactions.filter((tx) => tx.userId === req.user.id);
  res.json(userTransactions.sort((a, b) => new Date(b.date) - new Date(a.date)));
});

router.post('/', (req, res) => {
  const { type, category, amount, date, note } = req.body;
  if (!type || !category || !amount || !date) {
    return res.status(400).json({ error: 'Please provide transaction type, category, amount and date' });
  }
  const newTx = {
    id: uuidv4(),
    userId: req.user.id,
    type,
    category,
    amount: Number(amount),
    date,
    note: note || ''
  };
  transactions.push(newTx);
  res.status(201).json(newTx);
});

router.put('/:id', (req, res) => {
  const tx = transactions.find((item) => item.id === req.params.id && item.userId === req.user.id);
  if (!tx) {
    return res.status(404).json({ error: 'Transaction not found' });
  }
  const { type, category, amount, date, note } = req.body;
  tx.type = type || tx.type;
  tx.category = category || tx.category;
  tx.amount = amount !== undefined ? Number(amount) : tx.amount;
  tx.date = date || tx.date;
  tx.note = note || tx.note;
  res.json(tx);
});

router.delete('/:id', (req, res) => {
  const index = transactions.findIndex((item) => item.id === req.params.id && item.userId === req.user.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Transaction not found' });
  }
  transactions.splice(index, 1);
  res.json({ success: true });
});

module.exports = router;
