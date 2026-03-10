import { create } from 'zustand';
import { User, UserStatus, Notification } from '../../../shared/types';

interface AppState {
  user: User | null;
  setUser: (user: User | null) => void;
  status: UserStatus;
  setStatus: (status: UserStatus) => void;
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  clearNotifications: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  user: null,
  setUser: (user) => set({ user }),
  status: UserStatus.OFFLINE,
  setStatus: (status) => set({ status }),
  notifications: [],
  addNotification: (notification) =>
    set((state) => ({ notifications: [notification, ...state.notifications] })),
  clearNotifications: () => set({ notifications: [] }),
}));
