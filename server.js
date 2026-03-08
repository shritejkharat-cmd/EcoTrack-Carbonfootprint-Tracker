// Load environment variables from .env file
require('dotenv').config();

const app = require('./app');
const connectDB = require('./server/config/db');

// Use PORT from .env or default to 3000
const PORT = process.env.PORT || 3000;

// Connect to MongoDB, then start the Express server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`EcoTrack server running on http://localhost:${PORT}`);
      console.log(`Test API: http://localhost:${PORT}/api/test`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
