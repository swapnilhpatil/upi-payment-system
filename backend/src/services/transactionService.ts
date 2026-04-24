import Transaction, { TransactionType, TransactionStatus } from '../models/Transaction';
import User from '../models/User';

export const processTransfer = async (senderId: any, recipientUpiId: string, amount: number) => {
  const sender = await User.findById(senderId);
  if (!sender) throw new Error('Sender not found');

  const recipient = await User.findOne({ $or: [{ upiId: recipientUpiId }, { phone: recipientUpiId }] });
  if (!recipient) throw new Error('Recipient not found');

  if (sender._id.equals(recipient._id)) {
    throw new Error('Cannot send money to yourself');
  }

  if (sender.balance < amount) {
    throw new Error('Insufficient balance');
  }

  // Atomic-like update (ideally use Mongoose sessions for multi-doc atomicity)
  sender.balance -= amount;
  recipient.balance += amount;

  await sender.save();
  await recipient.save();

  return await Transaction.create({
    sender: sender._id,
    receiver: recipient._id,
    amount,
    type: TransactionType.TRANSFER,
    status: TransactionStatus.COMPLETED,
  });
};

export const getUserTransactions = async (userId: any) => {
  return await Transaction.find({ $or: [{ sender: userId }, { receiver: userId }] })
    .populate('sender', 'name email phone upiId')
    .populate('receiver', 'name email phone upiId')
    .sort({ timestamp: -1 });
};
