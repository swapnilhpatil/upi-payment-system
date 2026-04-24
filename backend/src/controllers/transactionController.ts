import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import User from '../models/User';
import { AuthRequest } from '../middleware/protect';
import catchAsync from '../utils/catchAsync';
import * as transactionService from '../services/transactionService';

export const sendMoney = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const { recipientUpiId, amount, mpin } = req.body;
    if (!recipientUpiId || !amount || !mpin) {
        return res.status(400).json({ message: 'Please fill all the fields' });
    }

    const parsedAmount = parseFloat(amount);
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
        return res.status(400).json({ message: 'Amount must be a number greater than zero' });
    }

    const sender = await User.findById(req.user!._id);
    if (!sender) return res.status(404).json({ message: 'Sender not found' });
    
    if (!sender.mPin || !(await bcrypt.compare(mpin, sender.mPin))) {
        return res.status(400).json({ message: 'Invalid MPin' });
    }

    try {
        const transaction = await transactionService.processTransfer(sender._id, recipientUpiId, parsedAmount);
        res.status(201).json({ 
            message: 'Money sent successfully', 
            data: transaction 
        });
    } catch (error: any) {
        res.status(400).json({ message: error.message });
    }
});

export const getTransactions = catchAsync(async (req: AuthRequest, res: Response, next: NextFunction) => {
    const transactions = await transactionService.getUserTransactions(req.user!._id);
    res.status(200).json({ data: transactions });
});
