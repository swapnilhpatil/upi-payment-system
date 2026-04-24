import { Request, Response, NextFunction } from 'express';
import User from '../models/User';
import { AuthRequest } from '../middleware/protect';
import catchAsync from '../utils/catchAsync';
import * as authService from '../services/authService';

export const registerUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { name, email, phone, password } = req.body;
    if (!name || !email || !phone || !password) {
        return res.status(400).json({ message: 'Please fill all the fields' });
    }
    const exstingUser = await authService.findUserByEmailOrPhone(email, phone);
    if (exstingUser) {
        return res.status(400).json({ message: 'User with this email or phone already exists' });
    }

    const user = await authService.createUser({ name, email, phone, password });

    if (user) {
        res.status(201).json({
            message: 'User registered successfully',
            data: authService.getAuthResponse(user)
        });
    } else {
        res.status(400).json({ message: 'Invalid user data' });
    }
});

export const loginUser = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Please fill all the fields' });
    }
    const user = await User.findOne({ email });
    if (!user || !(await authService.validatePassword(password, user))) {
        return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({
        message: 'Login successful',
        data: authService.getAuthResponse(user)
    });
});

export const setMPin = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { mPin } = req.body;
    if (!mPin || mPin.length !== 4 || !/^\d{4}$/.test(mPin)) {
        return res.status(400).json({ message: 'Please provide a valid 4-digit MPin' });
    }

    const hashedMPin = await authService.hashMPin(mPin);
    const getUser = await authService.updateMPin(req.user!._id as unknown as string, hashedMPin);

    if (!getUser) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json({
        message: 'MPin set successfully', data: {
            id: getUser._id,
            name: getUser.name,
        }
    });
});

export const getUserProfile = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = await User.findById(req.user!._id).select('-password -mPin');
    res.json({ message: 'User profile retrieved successfully', data: user });
});
