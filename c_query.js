import mongoose from 'mongoose';
import User from './api/models/User.js';

async function run() {
  await mongoose.connect('mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0');
  const users = await User.find();
  console.log(JSON.stringify(users, null, 2));
  process.exit(0);
}
run();
