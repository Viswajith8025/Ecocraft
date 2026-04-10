require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Static folder for uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Connect DB
connectDB();

app.get('/', (req, res) => res.send('EcoCraft API is running...'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/crafts', require('./routes/crafts'));
app.use('/api/craftsmen', require('./routes/craftsmen'));
app.use('/api/upload', require('./routes/upload'));
app.use('/api/suggest', require('./routes/suggest'));
app.use("/uploads", express.static("uploads"));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port: ${PORT}`));
