import mongoose from 'mongoose';
import User from './api/models/User.js';

async function verifyUser() {
  await mongoose.connect('mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0');
  
  const admin = await User.findOne({ username: 'admin1' });
  console.log('Record for admin1:');
  console.log(admin);

  console.log("Checking exact match for admin1/password:");
  const exact = await User.findOne({ username: 'admin1', password: 'password' });
  console.log(exact);

  process.exit(0);
}

verifyUser().catch(console.error);
