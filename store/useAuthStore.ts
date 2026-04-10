import { create } from 'zustand';
import type { User, WalletTransaction } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  walletTransactions: WalletTransaction[];
  
  // Actions
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, username: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
  addFunds: (amount: number) => Promise<boolean>;
  sendTip: (streamerId: string, amount: number, message?: string) => Promise<boolean>;
}

const mockUser: User = {
  id: 'user1',
  username: 'StreamViewer',
  email: 'viewer@streamhub.com',
  avatar: 'https://randomuser.me/api/portraits/men/75.jpg',
  bio: 'Just a casual gamer who loves watching streams! 🎮',
  followers: 156,
  following: 42,
  verified: false,
  joinDate: new Date('2023-06-15'),
  walletBalance: 125.50,
};

const mockTransactions: WalletTransaction[] = [
  {
    id: 't1',
    type: 'deposit',
    amount: 50,
    description: 'Added funds via PayPal',
    timestamp: new Date(Date.now() - 86400000 * 7),
    status: 'completed',
  },
  {
    id: 't2',
    type: 'tip_sent',
    amount: -10,
    description: 'Tip to NightOwlGamer',
    timestamp: new Date(Date.now() - 86400000 * 3),
    status: 'completed',
  },
  {
    id: 't3',
    type: 'deposit',
    amount: 100,
    description: 'Added funds via Credit Card',
    timestamp: new Date(Date.now() - 86400000),
    status: 'completed',
  },
  {
    id: 't4',
    type: 'tip_sent',
    amount: -5,
    description: 'Tip to PixelQueen',
    timestamp: new Date(Date.now() - 3600000),
    status: 'completed',
  },
];

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  walletTransactions: mockTransactions,

  login: async (email, password) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (email && password) {
      set({ 
        user: mockUser, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },

  signup: async (email, username, password) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (email && username && password) {
      const newUser: User = {
        ...mockUser,
        id: `user_${Date.now()}`,
        email,
        username,
        joinDate: new Date(),
        followers: 0,
        following: 0,
        walletBalance: 0,
      };
      
      set({ 
        user: newUser, 
        isAuthenticated: true, 
        isLoading: false 
      });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },

  logout: () => {
    set({ 
      user: null, 
      isAuthenticated: false,
      walletTransactions: [],
    });
  },

  updateUser: (updates) => {
    const currentUser = get().user;
    if (currentUser) {
      set({ user: { ...currentUser, ...updates } });
    }
  },

  addFunds: async (amount) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const currentUser = get().user;
    if (currentUser && amount > 0) {
      const newTransaction: WalletTransaction = {
        id: `t_${Date.now()}`,
        type: 'deposit',
        amount,
        description: 'Added funds',
        timestamp: new Date(),
        status: 'completed',
      };
      
      set({
        user: { ...currentUser, walletBalance: currentUser.walletBalance + amount },
        walletTransactions: [newTransaction, ...get().walletTransactions],
        isLoading: false,
      });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },

  sendTip: async (streamerId, amount, message) => {
    set({ isLoading: true });
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const currentUser = get().user;
    if (currentUser && amount > 0 && currentUser.walletBalance >= amount) {
      const newTransaction: WalletTransaction = {
        id: `t_${Date.now()}`,
        type: 'tip_sent',
        amount: -amount,
        description: message || `Tip to streamer`,
        timestamp: new Date(),
        status: 'completed',
      };
      
      set({
        user: { ...currentUser, walletBalance: currentUser.walletBalance - amount },
        walletTransactions: [newTransaction, ...get().walletTransactions],
        isLoading: false,
      });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },
}));