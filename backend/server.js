const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const transactionRoutes = require('./routes/transactions');
const adminRoutes = require('./routes/admin');
const { verifyToken } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/transactions', verifyToken, transactionRoutes);
app.use('/api/admin', verifyToken, adminRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'FinTrack backend is running. Use /api/health or connect via frontend on localhost:3000.' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FinTrack API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`FinTrack backend running on http://localhost:${PORT}`);
});
