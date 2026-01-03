export type ModuleStatus = 'active' | 'inactive' | 'locked' | 'maintenance';

export interface FeatureFlag {
  key: string;
  name: string;
  status: ModuleStatus;
  limit?: number; // e.g. 5 users
  usage?: number; // e.g. 3 users used
}

export interface Tenant {
  id: string;
  name: string;
  slug: string; // subdomain
  logo?: string;
  brandColor?: string;
  features: FeatureFlag[];
  stores: Store[];
}

export interface Store {
  id: string;
  name: string;
  location: string;
  isActive: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'manager' | 'staff';
  permissions: string[];
}

// MOCK DATA

export const MOCK_FEATURES: FeatureFlag[] = [
  { key: 'analytics', name: 'Advanced Analytics', status: 'active' },
  { key: 'inventory', name: 'Inventory Management', status: 'active' },
  { key: 'crm', name: 'Customer CRM', status: 'locked' }, // Paywalled
  { key: 'payroll', name: 'Payroll', status: 'maintenance' },
];

export const MOCK_STORES: Store[] = [
  { id: 'store-1', name: 'Downtown Flagship', location: 'NY, USA', isActive: true },
  { id: 'store-2', name: 'Westside Mall', location: 'LA, USA', isActive: true },
  { id: 'store-3', name: 'Online Store', location: 'Cloud', isActive: false },
];

export const MOCK_TENANTS: Tenant[] = [
  {
    id: 'tenant-1',
    name: 'Acme Corp',
    slug: 'acme',
    brandColor: '#2563eb', // Blue
    features: MOCK_FEATURES,
    stores: MOCK_STORES,
  },
  {
    id: 'tenant-2',
    name: 'Stark Industries',
    slug: 'stark',
    brandColor: '#dc2626', // Red
    features: [
      ...MOCK_FEATURES,
      { key: 'crm', name: 'Customer CRM', status: 'active' } // Unlocked for Stark
    ],
    stores: [MOCK_STORES[0]],
  },
  {
    id: 'tenant-3',
    name: 'Wayne Ent',
    slug: 'wayne',
    brandColor: '#111827', // Black
    features: MOCK_FEATURES.map(f => ({ ...f, status: 'active' })), // All Unlocked
    stores: MOCK_STORES,
  }
];

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Admin User',
    email: 'admin@pulse.com',
    role: 'admin',
    permissions: ['all'],
  },
  {
    id: 'user-2',
    name: 'Store Manager',
    email: 'manager@pulse.com',
    role: 'manager',
    permissions: ['view_dashboard', 'manage_inventory', 'view_reports'],
  },
  {
    id: 'user-3',
    name: 'Staff Member',
    email: 'staff@pulse.com',
    role: 'staff',
    permissions: ['process_sale'],
  }
];
