import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { AuthRequest } from '../middleware/protect';
import catchAsync from '../utils/catchAsync';
import * as walletService from '../services/walletService';

export const addMoney = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => { 
    const { amount, mpin } = req.body;
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
        return res.status(400).json({ message: 'Please provide a valid amount greater than zero' });
    }
    
    const user = await User.findById(req.user!._id);
    if (!user || !user.mPin || !(await bcrypt.compare(mpin, user.mPin))) {
        return res.status(400).json({ message: 'Invalid MPIN or MPIN not set' });
    }

    const newBalance = await walletService.addMoneyToWallet(user._id, parsedAmount);

    res.json({ message: 'Money added successfully', data: { balance: newBalance } });
});

export const payBill = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { amount, mpin, billerName } = req.body;  
    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0 || !billerName) {
        return res.status(400).json({ message: 'Missing amount or biller name' });
    }
    
    const user = await User.findById(req.user!._id);
    if (!user || !user.mPin || !(await bcrypt.compare(mpin, user.mPin))) {
        return res.status(400).json({ message: 'Invalid MPIN' });
    }

    try {
        const newBalance = await walletService.processBillPayment(user._id, parsedAmount, billerName);
        res.json({ message: 'Bill paid successfully', data: { balance: newBalance } });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});
