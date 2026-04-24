import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
dotenv.config();

import User from './src/models/User';
import Logger from './src/utils/logger';

const users = [
    {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '9876543210',
        password: 'password123',
        upiId: 'john@upi',
        balance: 5000,
    },
    {
        name: 'Jane Smith',
        email: 'jane@example.com',
        phone: '9876543211',
        password: 'password123',
        upiId: 'jane@upi',
        balance: 3000,
    },
    {
        name: 'Bob Wilson',
        email: 'bob@example.com',
        phone: '9876543212',
        password: 'password123',
        upiId: 'bob@upi',
        balance: 7500,
    },
    {
        name: 'Alice Brown',
        email: 'alice@example.com',
        phone: '9876543213',
        password: 'password123',
        upiId: 'alice@upi',
        balance: 2000,
    },
    {
        name: 'Charlie Davis',
        email: 'charlie@example.com',
        phone: '9876543214',
        password: 'password123',
        upiId: 'charlie@upi',
        balance: 10000,
    },
];

const seedDatabase = async (): Promise<void> => {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        Logger.info('Connected to MongoDB');

        // Clear existing users
        await User.deleteMany({});
        Logger.info('Cleared existing users');

        // Hash passwords and create users
        const salt = await bcrypt.genSalt(10);
        const hashedUsers = await Promise.all(
            users.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, salt),
            }))
        );

        // Insert users
        const createdUsers = await User.insertMany(hashedUsers);
        Logger.info(`Created ${createdUsers.length} users`);

        // Display created users
        createdUsers.forEach((user) => {
            Logger.info(`- ${user.name} (${user.email}) - UPI: ${user.upiId} - Balance: ₹${user.balance}`);
        });

        Logger.info('Seed completed successfully!');
        process.exit(0);
    } catch (error) {
        Logger.error(`Error seeding database: ${error}`);
        process.exit(1);
    }
};

seedDatabase();
