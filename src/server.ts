import app from './app';
import { config } from './config';
import connectWithRetry from './config/database';

const server = app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
  connectWithRetry();
});

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('SIGINT signal received: closing server and MongoDB connection');
  server.close(() => {
    // Close mongoose connection if needed
    import('mongoose').then(mongoose => {
      mongoose.default.connection.close(false).then(() => {
        console.log('MongoDB connection closed');
        process.exit(0);
      });
    });
  });
});
