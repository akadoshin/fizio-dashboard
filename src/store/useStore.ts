import { create } from 'zustand';

interface GymInfo {
  name: string;
  location: string;
  totalMachines: number;
  plan: string;
}

interface CurrentUser {
  name: string;
  email: string;
  role: string;
  initials: string;
}

interface AppState {
  gymInfo: GymInfo;
  currentUser: CurrentUser;
  notificationCount: number;
  setGymInfo: (info: Partial<GymInfo>) => void;
  setCurrentUser: (user: Partial<CurrentUser>) => void;
  clearNotifications: () => void;
}

export const useStore = create<AppState>((set) => ({
  gymInfo: {
    name: 'FitnessHub Pro',
    location: 'Bogotá, CO',
    totalMachines: 15,
    plan: 'Business',
  },
  currentUser: {
    name: 'García Admin',
    email: 'admin@fizio.app',
    role: 'Gym Manager',
    initials: 'GA',
  },
  notificationCount: 3,
  setGymInfo: (info) =>
    set((state) => ({ gymInfo: { ...state.gymInfo, ...info } })),
  setCurrentUser: (user) =>
    set((state) => ({ currentUser: { ...state.currentUser, ...user } })),
  clearNotifications: () => set({ notificationCount: 0 }),
}));
