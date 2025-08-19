require('dotenv').config({ path: './.env' });
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const clerkWebhookRouter = require('./routes/clerk.webhook.router');
const youtubeRouter = require('./routes/youtube.router');
const fileUploadRouter = require('./routes/fileupload.router');

const app = express();
const port = 5000;

// Connect to MongoDB (optional for YouTube functionality)
try {
  connectDB();
} catch (error) {
  console.log('MongoDB connection failed, but YouTube API will still work:', error.message);
}

// Configure CORS to allow requests from frontend
app.use(cors({
  origin: [
    'http://localhost:8081', 
    'http://localhost:8080', 
    'http://localhost:3000',
    'http://localhost:5173', // Vite default port
    'http://127.0.0.1:5173',
    'http://127.0.0.1:3000',
    'http://127.0.0.1:8080'
  ],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());

// Routes
app.use('/api/webhooks', clerkWebhookRouter);
app.use('/api/youtube', youtubeRouter);
app.use('/api/upload-file', fileUploadRouter);

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.get('/test', (req, res) => {
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
  console.log('YouTube API endpoints available at /api/youtube/*');
});