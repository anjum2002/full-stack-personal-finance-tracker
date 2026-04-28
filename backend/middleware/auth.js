const jwt = require('jsonwebtoken');
const { users, logs } = require('../data/db');

const SECRET = process.env.JWT_SECRET || 'fintrack-secret';

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: '8h' });
}

function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    const user = users.find((item) => item.id === decoded.id);
    if (!user) {
      return res.status(401).json({ error: 'Invalid token user' });
    }
    req.user = { id: user.id, email: user.email, role: user.role, name: user.name };
    logs.unshift({ type: 'access', userId: user.id, path: req.path, time: new Date().toISOString() });
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user || req.user.role !== role) {
      return res.status(403).json({ error: 'Forbidden: insufficient privileges' });
    }
    next();
  };
}

module.exports = { verifyToken, requireRole, signToken };
