import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export enum TransactionType {
  TRANSFER = 'TRANSFER',
  ADD_MONEY_WALLET = 'ADD_MONEY_WALLET',
  BILL_PAYMENT = 'BILL_PAYMENT',
  WITHDRAWAL = 'WITHDRAWAL',
  PAY_BILL = 'PAY_BILL',
  RECEIVE_MONEY = 'RECEIVE_MONEY',
  REFUND = 'REFUND',
  CASHBACK = 'CASHBACK',
  OTHER = 'OTHER'
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED'
}

export interface ITransaction extends Document {
  sender: Types.ObjectId;
  receiver?: Types.ObjectId;
  amount: number;
  billerName?: string;
  type: TransactionType;
  status: TransactionStatus;
  timestamp: Date;
}

const transactionSchema: Schema = new Schema({
    sender: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    receiver: {
        type: Schema.Types.ObjectId,
        ref: 'User',
    },
    amount: {
        type: Number,
        required: true,
    },
    billerName: {
        type: String,
    },
    type: {
        type: String,
        enum: Object.values(TransactionType),
        required: true,
    },
    status: {
        type: String,
        enum: Object.values(TransactionStatus),
        default: TransactionStatus.PENDING,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
});

const Transaction: Model<ITransaction> = mongoose.model<ITransaction>('Transaction', transactionSchema);
export default Transaction;
