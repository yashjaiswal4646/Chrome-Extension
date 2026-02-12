import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema({
  website: String,
  timeSpent: Number,
  date: { type: Date, default: Date.now }
});

export default mongoose.model('Report', reportSchema);
