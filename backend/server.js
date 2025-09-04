const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Quizlet Clone API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API Routes (to be implemented)
// app.use('/api/auth', require('./routes/auth'));
// app.use('/api/users', require('./routes/users'));
// app.use('/api/sets', require('./routes/studySets'));
// app.use('/api/progress', require('./routes/progress'));

// Basic routes placeholder
app.get('/api', (req, res) => {
  res.json({
    message: 'Welcome to Quizlet Clone API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        profile: 'GET /api/auth/me'
      },
      studySets: {
        getAll: 'GET /api/sets',
        create: 'POST /api/sets',
        getById: 'GET /api/sets/:id',
        update: 'PUT /api/sets/:id',
        delete: 'DELETE /api/sets/:id'
      },
      progress: {
        record: 'POST /api/progress',
        getBySet: 'GET /api/progress/:setId',
        analytics: 'GET /api/analytics/:userId'
      }
    }
  });
});

// Database connection
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizlet-clone';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log('✅ MongoDB connected successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    
    // In development, continue without database
    if (process.env.NODE_ENV !== 'production') {
      console.log('🔄 Continuing without database connection in development mode');
    } else {
      process.exit(1);
    }
  }
};

// Global error handler
app.use((error, req, res, next) => {
  console.error('Global error handler:', error);
  
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
  });
});

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `API endpoint ${req.method} ${req.originalUrl} not found`
  });
});

// Catch-all handler for non-API routes (for frontend routing in production)
app.get('*', (req, res) => {
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      message: 'API endpoint not found'
    });
  }
  
  // In production, serve the frontend build
  if (process.env.NODE_ENV === 'production') {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
  } else {
    res.json({
      message: 'Frontend not served in development mode. Use npm run dev to start both servers.'
    });
  }
});

// Start server
const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log('\n🚀 Quizlet Clone API Server Started');
    console.log(`📍 Server running on port ${PORT}`);
    console.log(`🌐 API URL: http://localhost:${PORT}/api`);
    console.log(`💻 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log('===============================================\n');
  });
};

startServer().catch(console.error);

module.exports = app;
