require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const babyRoutes = require('./routes/babyRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Connection (using a local instance or mock connection for this demo if needed)
// For the sake of this environment, we'll assume a local mongodb or use a placeholder
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/maatrava';

mongoose.connect(MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/baby', babyRoutes);

app.get('/', (req, res) => {
    res.send('Maatrava API is running...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
