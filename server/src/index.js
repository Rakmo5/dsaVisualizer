// Load environment variables
require('dotenv').config({path:'../.env'});

const express = require('express');
const mongoose = require('mongoose');

const app = express();

// 2️⃣ Middleware
app.use(express.json());

console.log('Mongo URI:', process.env.MONGO_URI);


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:',err))
// routes
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok', uptime: process.uptime() });
});

app.get('/', (req, res) => {
  res.send('👋 Welcome to the DSA Visualizer Backend!');
});

//  Start server
const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`✅ Server is running on http://localhost:${port}`);
});

