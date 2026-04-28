const bcrypt = require('bcryptjs');

const users = [
  {
    id: 'u1',
    name: 'Admin',
    email: 'admin@fintrack.com',
    passwordHash: bcrypt.hashSync('Admin@123', 8),
    role: 'admin'
  },
  {
    id: 'u2',
    name: 'Rasheda',
    email: 'rasheda@example.com',
    passwordHash: bcrypt.hashSync('Password123', 8),
    role: 'user'
  }
];

const transactions = [
  {
    id: 't1',
    userId: 'u2',
    type: 'income',
    category: 'Salary',
    amount: 30000,
    date: '2026-04-24',
    note: 'Monthly salary'
  },
  {
    id: 't2',
    userId: 'u2',
    type: 'expense',
    category: 'Food',
    amount: 450,
    date: '2026-04-25',
    note: 'Lunch'
  }
];

const logs = [];

module.exports = { users, transactions, logs };
