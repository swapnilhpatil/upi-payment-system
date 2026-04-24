import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { BackendTransaction, TransactionViewModel, BackendUser } from '@/types/api';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2
  }).format(amount)
}

export function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export function mapBackendTransaction(tx: BackendTransaction, currentUserId: string): TransactionViewModel {
  const isDebit = (typeof tx.sender === 'string' ? tx.sender : tx.sender?._id) === currentUserId;
  const otherParty = isDebit ? (tx.receiver as BackendUser) : (tx.sender as BackendUser);
  
  return {
    id: tx._id,
    type: isDebit ? 'debit' : 'credit',
    amount: tx.amount,
    description: tx.description || (isDebit ? `To: ${otherParty?.name || 'Unknown'}` : `From: ${otherParty?.name || 'Unknown'}`),
    date: tx.timestamp,
    status: tx.status,
    recipientUpiId: otherParty?.upiId,
    senderUpiId: isDebit ? undefined : (tx.sender as BackendUser)?.upiId
  };
}
