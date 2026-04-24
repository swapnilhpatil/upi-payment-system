import User from '../models/User';
import Transaction, { TransactionType, TransactionStatus } from '../models/Transaction';

export const addMoneyToWallet = async (userId: any, amount: number) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  user.balance += amount;
  await user.save();

  await Transaction.create({
    sender: user._id,
    receiver: user._id,
    amount,
    type: TransactionType.ADD_MONEY_WALLET,
    status: TransactionStatus.COMPLETED,
  });

  return user.balance;
};

export const processBillPayment = async (userId: any, amount: number, billerName: string) => {
  const user = await User.findById(userId);
  if (!user) throw new Error('User not found');

  if (user.balance < amount) {
    throw new Error('Insufficient balance');
  }

  user.balance -= amount;
  await user.save();

  await Transaction.create({
    sender: user._id,
    amount,
    billerName,
    type: TransactionType.BILL_PAYMENT,
    status: TransactionStatus.COMPLETED,
  });

  return user.balance;
};
