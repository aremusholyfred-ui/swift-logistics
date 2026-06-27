export type UserRole = 'user' | 'dispatcher' | 'admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  bankDetails?: {
    accountNumber: string;
    bankName: string;
    accountName: string;
  };
}

export type ShipmentStatus = 'pending' | 'assigned' | 'in-transit' | 'delivered';

export interface Shipment {
  id: string;
  userId: string;
  userName: string;
  dispatcherId?: string;
  dispatcherName?: string;
  pickupLocation: string;
  destination: string;
  parcelType: string;
  weight: number;
  price: number;
  status: ShipmentStatus;
  paid: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  amount: number;
  type: 'earning' | 'withdrawal';
  status: 'pending' | 'completed';
  date: string;
}

export interface Wallet {
  userId: string;
  balance: number;
  transactions: Transaction[];
}
