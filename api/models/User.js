import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String, // Keeping it simple for demo purposes (no hashing for now as per simple requirements)
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'normal'],
    default: 'normal'
  },
  permissions: {
    read: { type: Boolean, default: false },
    write: { type: Boolean, default: false }
  }
});

export default mongoose.models.User || mongoose.model('User', userSchema);
