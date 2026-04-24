import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/User';

const generateToken = (userId: string): string => {
  return jwt.sign({ userId }, process.env.JWT_SECRET as string, { expiresIn: '30d' });
};

export const findUserByEmailOrPhone = async (email: string, phone: string) => {
  return await User.findOne({ $or: [{ email }, { phone }] });
};

export const createUser = async (userData: any) => {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(userData.password, salt);
  const sanitizedName = userData.email.toLowerCase();
  const upiId = `${sanitizedName.split('@')[0]}@upi`;

  return await User.create({
    ...userData,
    password: hashedPassword,
    upiId,
  });
};

export const validatePassword = async (password: string, user: IUser) => {
  return await bcrypt.compare(password, user.password);
};

export const hashMPin = async (mPin: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(mPin, salt);
};

export const updateMPin = async (userId: string, hashedMPin: string) => {
  return await User.findByIdAndUpdate(userId, { mPin: hashedMPin }, { new: true }).select('-password');
};

export const getAuthResponse = (user: IUser) => {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    upiId: user.upiId,
    balance: user.balance,
    hasMPinSet: !!user.mPin,
    token: generateToken(user._id as unknown as string),
  };
};
