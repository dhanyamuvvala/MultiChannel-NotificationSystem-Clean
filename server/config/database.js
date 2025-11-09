const mongoose = require('mongoose');
const logger = require('../utils/logger');

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/notificationsystem';
    
    // Connection options
    const options = {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    };

    // Add connection timeout for Docker
    if (process.env.NODE_ENV === 'production' || process.env.DOCKER_ENV === 'true') {
      options.serverSelectionTimeoutMS = 30000; // 30 seconds
      options.connectTimeoutMS = 30000;
    }

    const conn = await mongoose.connect(mongoURI, options);

    logger.info(`MongoDB Connected: ${conn.connection.host}`);
    logger.info(`Database: ${conn.connection.name}`);
    
    // Handle connection events
    mongoose.connection.on('error', (err) => {
      logger.error(`MongoDB connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('MongoDB reconnected');
    });

  } catch (error) {
    logger.error(`MongoDB connection error: ${error.message}`);
    logger.error('Please ensure MongoDB is running and accessible');
    
    // In Docker, retry connection
    if (process.env.DOCKER_ENV === 'true') {
      logger.info('Retrying MongoDB connection in 5 seconds...');
      setTimeout(() => connectDB(), 5000);
    } else {
      process.exit(1);
    }
  }
};

module.exports = connectDB;


