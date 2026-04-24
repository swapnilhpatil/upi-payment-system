import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  password: string;
  upiId?: string;
  mPin?: string;
  balance: number;
  timestamp: Date;
  createdAt: Date;
}

const userSchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    phone: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    upiId: {
        type: String,
        unique: true,
    },
    mPin: {
        type: String,
    },
    balance: {
        type: Number,
        default: 1000,
    },
    timestamp: {
        type: Date,
        default: Date.now,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

const User: Model<IUser> = mongoose.model<IUser>('User', userSchema);
export default User;
