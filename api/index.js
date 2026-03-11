import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import User from './models/User.js';

const app = express();
app.use(express.json());
app.use(cors());

// Avoid multiple connections in serverless environments
let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  try {
    const conn = await mongoose.connect(
      'mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0'
    );
    isConnected = !!conn.connections[0].readyState;
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
  }
};

// Seed Script to initialize 5 users
const seedUsers = async () => {
  const count = await User.countDocuments();
  if (count === 0) {
    await User.insertMany([
      { username: 'admin1', password: 'AdminPass', role: 'admin', permissions: { read: true, write: true } },
      { username: 'admin2', password: 'AdminPass', role: 'admin', permissions: { read: true, write: true } },
      { username: 'user1', password: 'UserPass', role: 'normal', permissions: { read: true, write: false } },
      { username: 'user2', password: 'UserPass', role: 'normal', permissions: { read: false, write: false } },
      { username: 'user3', password: 'UserPass', role: 'normal', permissions: { read: false, write: false } }
    ]);
    console.log('Inital users seeded!');
  }
};

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

// Authenticate user
app.post('/api/login', async (req, res) => {
  await connectDB();
  await seedUsers();

  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username, password });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    // Return user info. In a real app, generate JWT token.
    res.json({
      _id: user._id,
      username: user.username,
      role: user.role,
      permissions: user.permissions
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Register user
app.post('/api/register', async (req, res) => {
  await connectDB();
  await seedUsers();

  const { username, password } = req.body;
  try {
    const existing = await User.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    
    // Automatically make first non-seeded user a normal user. 
    // In a real app, admins would assign roles.
    const user = new User({ 
      username, 
      password, 
      role: 'normal',
      permissions: { read: false, write: false }
    });
    await user.save();
    
    res.status(201).json({
      _id: user._id,
      username: user.username,
      role: user.role,
      permissions: user.permissions
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Auth Middleware (Basic simulation using generic headers instead of real JWT for simplicity)
const authMiddleware = async (req, res, next) => {
  await connectDB();
  const userId = req.headers['x-user-id'];
  if (!userId) return res.status(401).json({ message: 'Unauthorized' });
  const user = await User.findById(userId);
  if (!user) return res.status(401).json({ message: 'User not found' });
  req.user = user;
  next();
};

// Admin Middleware (RBAC Implementation)
const adminMiddleware = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admin access required' });
  }
};

// Get all users (Visible for simplicity, although we can restrict to admins)
app.get('/api/users', authMiddleware, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update User Permissions (Admin Only)
app.patch('/api/users/:id/permissions', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const { read, write } = req.body;
    const updateData = {};
    if (read !== undefined) updateData['permissions.read'] = read;
    if (write !== undefined) updateData['permissions.write'] = write;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    ).select('-password');

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default app;

if (process.env.NODE_ENV !== 'production') {
  app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
  });
}
