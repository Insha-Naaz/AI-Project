require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const chatRoutes = require('./routes/chatRoutes');
const workflowRoutes = require('./routes/workflowRoutes');

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('AI Project API is running ✅'));

app.use('/api/chat', chatRoutes);
app.use('/api/workflow', workflowRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));