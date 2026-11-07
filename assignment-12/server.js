const express = require('express');
const app = express();

app.use(express.json());

const logger = require('./middleware/logger');
const ticketRoutes = require('./routes/ticketRoutes');

// Application-level middleware
app.use(logger);

// Ticket routes
app.use('/api/tickets', ticketRoutes);

app.listen(3000, () => {
    console.log('Server running on port 3000');
});