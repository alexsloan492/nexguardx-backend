const express = require('express');
const cors = require('cors');
const app = express();

// Import route modules
const logsRouter = require('./routes/logs');
const phishingRouter = require('./routes/phishing');

app.use(cors());
app.use(express.json());

// Route bindings
app.use('/api/logs', logsRouter);
app.use('/api/phishing-list', phishingRouter);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
