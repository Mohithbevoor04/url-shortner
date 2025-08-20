const express = require('express');
const cors = require('cors');
const db = require('./database'); // Import database

const app = express();
app.use(express.json()); // Parse JSON
app.use(cors());         // Allow React frontend

// Routes
app.use('/', require('./routes/url'));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
