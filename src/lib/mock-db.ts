import { Shipment, User, Wallet, Transaction, ShipmentStatus } from './types';

const STORAGE_KEYS = {
  USERS: 'logistics_users',
  SHIPMENTS: 'logistics_shipments',
  WALLETS: 'logistics_wallets',
  CURRENT_USER: 'logistics_current_user',
};

// Initial mock data if empty
const INITIAL_ADMIN: User = {
  id: 'admin-1',
  email: 'admin@logistics.com',
  name: 'System Admin',
  role: 'admin',
};

export const mockDb = {
  getUsers: (): User[] => {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    return data ? JSON.parse(data) : [INITIAL_ADMIN];
  },
  saveUsers: (users: User[]) => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  },
  
  getShipments: (): Shipment[] => {
    const data = localStorage.getItem(STORAGE_KEYS.SHIPMENTS);
    return data ? JSON.parse(data) : [];
  },
  saveShipments: (shipments: Shipment[]) => {
    localStorage.setItem(STORAGE_KEYS.SHIPMENTS, JSON.stringify(shipments));
  },

  getWallets: (): Wallet[] => {
    const data = localStorage.getItem(STORAGE_KEYS.WALLETS);
    return data ? JSON.parse(data) : [];
  },
  saveWallets: (wallets: Wallet[]) => {
    localStorage.setItem(STORAGE_KEYS.WALLETS, JSON.stringify(wallets));
  },

  getCurrentUser: (): User | null => {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return data ? JSON.parse(data) : null;
  },
  setCurrentUser: (user: User | null) => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  },

  // Helpers
  addUser: (user: User) => {
    const users = mockDb.getUsers();
    users.push(user);
    mockDb.saveUsers(users);
    
    if (user.role === 'dispatcher') {
      const wallets = mockDb.getWallets();
      wallets.push({ userId: user.id, balance: 0, transactions: [] });
      mockDb.saveWallets(wallets);
    }
  },

  addShipment: (shipment: Shipment) => {
    const shipments = mockDb.getShipments();
    shipments.push(shipment);
    mockDb.saveShipments(shipments);
  },

  updateShipmentStatus: (shipmentId: string, status: ShipmentStatus, dispatcherId?: string, dispatcherName?: string) => {
    const shipments = mockDb.getShipments();
    const index = shipments.findIndex(s => s.id === shipmentId);
    if (index !== -1) {
      shipments[index].status = status;
      if (dispatcherId) shipments[index].dispatcherId = dispatcherId;
      if (dispatcherName) shipments[index].dispatcherName = dispatcherName;
      
      // If delivered, add earnings to dispatcher wallet
      if (status === 'delivered' && shipments[index].dispatcherId) {
        const wallets = mockDb.getWallets();
        const walletIndex = wallets.findIndex(w => w.userId === shipments[index].dispatcherId);
        if (walletIndex !== -1) {
          const earning = shipments[index].price * 0.8; // 80% to dispatcher
          wallets[walletIndex].balance += earning;
          wallets[walletIndex].transactions.push({
            id: Math.random().toString(36).substr(2, 9),
            userId: shipments[index].dispatcherId!,
            amount: earning,
            type: 'earning',
            status: 'completed',
            date: new Date().toISOString()
          });
          mockDb.saveWallets(wallets);
        }
      }
      
      mockDb.saveShipments(shipments);
    }
  },

  withdrawFunds: (userId: string, amount: number) => {
    const wallets = mockDb.getWallets();
    const index = wallets.findIndex(w => w.userId === userId);
    if (index !== -1 && wallets[index].balance >= amount) {
      wallets[index].balance -= amount;
      wallets[index].transactions.push({
        id: Math.random().toString(36).substr(2, 9),
        userId,
        amount,
        type: 'withdrawal',
        status: 'completed',
        date: new Date().toISOString()
      });
      mockDb.saveWallets(wallets);
      return true;
    }
    return false;
  }
};
