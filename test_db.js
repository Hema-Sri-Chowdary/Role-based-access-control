import mongoose from 'mongoose';

async function testDB() {
  try {
    console.log('Connecting...');
    await mongoose.connect('mongodb+srv://hemasrichowdarykilaru_db_user:3dZKlgrhLQWJeLx4@cluster0.1ttjoyg.mongodb.net/rbac_db?retryWrites=true&w=majority&appName=Cluster0', {
        serverSelectionTimeoutMS: 5000
    });
    console.log('Success');
    process.exit(0);
  } catch (e) {
    console.error('Failed:', e);
    process.exit(1);
  }
}

testDB();
