import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import reportRoutes from './routes/reportRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/productive-extension');

app.use('/api/reports', reportRoutes);

app.listen(5000, () => console.log('Server running on port 5000'));
