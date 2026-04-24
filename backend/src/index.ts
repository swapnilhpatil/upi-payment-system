import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import connectDB from './config/db';
import Logger from './utils/logger';

const port = process.env.PORT || 3000;

// Connect to Database
connectDB();

// Start Server
app.listen(port, () => {
   Logger.info(`Server is running on port ${port}`);
   Logger.info(`Swagger Docs available at http://localhost:${port}/api-docs`);
});
