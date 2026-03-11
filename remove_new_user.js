import mongoose from 'mongoose';
import User from './api/models/User.js';

async function removeUser() {
  await mongoose.connect('mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0');
  
  const result = await User.deleteOne({ username: 'newuser123' });
  console.log('Removed newuser123:', result);

  process.exit(0);
}

removeUser().catch(console.error);
