import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Tenant, User, Store, FeatureFlag, ModuleStatus } from './mock-data';

interface AppState {
  // Session
  isAuthenticated: boolean;
  currentUser: User | null;
  currentTenant: Tenant | null;
  currentStore: Store | null;
  
  // Actions
  login: (user: User) => void;
  logout: () => void;
  setTenant: (tenant: Tenant) => void;
  setStore: (store: Store) => void;
  
  // Helpers
  hasPermission: (permission: string) => boolean;
  getFeatureStatus: (featureKey: string) => ModuleStatus;
  isFeatureEnabled: (featureKey: string) => boolean;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      currentUser: null,
      currentTenant: null,
      currentStore: null,

      login: (user) => set({ isAuthenticated: true, currentUser: user }),
      logout: () => set({ isAuthenticated: false, currentUser: null, currentTenant: null, currentStore: null }),
      setTenant: (tenant) => set({ currentTenant: tenant, currentStore: null }), // Reset store on tenant change
      setStore: (store) => set({ currentStore: store }),

      hasPermission: (permission) => {
        const { currentUser } = get();
        if (!currentUser) return false;
        if (currentUser.role === 'admin') return true;
        return currentUser.permissions.includes(permission);
      },

      getFeatureStatus: (featureKey) => {
        const { currentTenant } = get();
        if (!currentTenant) return 'locked';
        
        const feature = currentTenant.features.find((f: FeatureFlag) => f.key === featureKey);
        return feature ? feature.status : 'locked';
      },

      isFeatureEnabled: (featureKey) => {
        const status = get().getFeatureStatus(featureKey);
        return status === 'active';
      }
    }),
    {
      name: 'pulse-storage',
    }
  )
);
