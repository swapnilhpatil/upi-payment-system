export interface BackendUser {
  _id: string;
  name: string;
  email: string;
  phone: string;
  upiId: string;
  balance: number;
  hasMPinSet: boolean;
}

export interface BackendTransaction {
  _id: string;
  sender: BackendUser | string;
  receiver: BackendUser | string;
  amount: number;
  type: string;
  status: string;
  timestamp: string;
  description?: string;
}

export interface TransactionViewModel {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
  status: string;
  recipientUpiId?: string;
  senderUpiId?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}
