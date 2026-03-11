import mongoose from 'mongoose';
import User from './api/models/User.js';

async function updatePasswords() {
  await mongoose.connect('mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0');
  
  // Update admins
  const adminResult = await User.updateMany(
    { role: 'admin' }, 
    { $set: { password: 'AdminPass' } }
  );
  console.log('Admins updated:', adminResult);

  // Update users
  const userResult = await User.updateMany(
    { role: 'normal' },
    { $set: { password: 'UserPass' } }
  );
  console.log('Users updated:', userResult);

  process.exit(0);
}

updatePasswords().catch(console.error);
