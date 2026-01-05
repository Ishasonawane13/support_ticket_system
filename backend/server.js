const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false}));
app.use(cors());

app.use('/api/users' , require('./routes/userRoutes'));
app.use('/api/tickets' , require('./routes/ticketRoutes'));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});