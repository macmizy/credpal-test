import mongoose from 'mongoose';
import { config } from './index';

const connectWithRetry = () => {
  mongoose.connect(config.mongoUri)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => {
      console.error('MongoDB connection error:', err);
      setTimeout(connectWithRetry, 5000);
    });
};

export default connectWithRetry;
