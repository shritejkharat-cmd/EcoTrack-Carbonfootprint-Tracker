const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();


// ============ Middleware ============
// Enable CORS for cross-origin requests
app.use(cors());
// Parse incoming JSON request bodies
app.use(express.json());
// Parse URL-encoded form data (e.g. from HTML forms)
app.use(express.urlencoded({ extended: true }));

// Serve static files (CSS, JS, images) from public folder
app.use(express.static(path.join(__dirname, 'public')));

// ============ API Routes ============
// Test endpoint to verify API is working
app.get('/api/test', (req, res) => {
  res.json({
    success: true,
    message: 'EcoTrack API is running',
    timestamp: new Date().toISOString()
  });
});

// Factory profile routes
app.use('/api/factories', require('./server/routes/factoryRoutes'));
// Emission data routes
app.use('/api/fuel', require('./server/routes/fuelRoutes'));
app.use('/api/electricity', require('./server/routes/electricityRoutes'));
app.use('/api/process', require('./server/routes/processEmissionRoutes'));
app.use('/api/waste', require('./server/routes/wasteByProductRoutes'));
app.use('/api/transport', require('./server/routes/transportLogisticsRoutes'));
app.use('/api/emission-results', require('./server/routes/emissionResultRoutes'));
app.use('/api/auth', require('./server/routes/authRoutes'));
app.use('/api/dashboard', require('./server/routes/dashboardRoutes'));
app.use('/api/report', require('./server/routes/reportRoutes'));

// ============ Page Routes ============
// Serve Login page (Default Entry Point)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'login.html'));
});

// Serve Register page
app.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'register.html'));
});

// Serve Home page (Protected)
app.get('/home', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'index.html'));
});

// Factory profile page
app.get('/factory', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'factory.html'));
});

// Dashboard page
app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'pages', 'dashboard.html'));
});

// Emission data entry pages
app.get('/fuel', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'fuel.html')));
app.get('/electricity', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'electricity.html')));
app.get('/process', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'process.html')));
app.get('/waste', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'waste.html')));
app.get('/transport', (req, res) => res.sendFile(path.join(__dirname, 'public', 'pages', 'transport.html')));

module.exports = app;
