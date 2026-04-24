import mongoose from 'mongoose';
import Logger from '../utils/logger';

const connectDB = async (): Promise<void> => {
    try {
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error('MONGO_URI is not defined in environment variables');
        }
        await mongoose.connect(uri);
        Logger.info('MongoDB is successfully connected.');
    } catch (error) {
        Logger.error(`MongoDB connection error: ${error}`);
        process.exit(1);
    }
}

export default connectDB;
