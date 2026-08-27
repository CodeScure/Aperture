const express = require('express');
const cors = require('cors');

const assetRoutes = require('./routes/assets');
const shareRoutes = require('./routes/share');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));

app.use('/api/assets', assetRoutes);
app.use('/api/share', shareRoutes);

app.use((req, res) => res.status(404).json({ error: `No route for ${req.method} ${req.path}` }));
app.use(errorHandler);

module.exports = app;
