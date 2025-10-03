export enum UserRole {
  Admin = 'admin',
  Subscriber = 'subscriber',
}

export enum SubscriberStatus {
    Active = 'Active',
    Expired = 'Expired',
    Suspended = 'Suspended',
}

export interface BillingHistoryItem {
    id: string;
    date: string;
    description: string;
    amount: number;
    status: 'Paid' | 'Unpaid';
}

export interface Subscriber {
    id: string;
    name: string;
    username: string;
    status: SubscriberStatus;
    profile: string;
    expiryDate: string;
    lastLogin: string;
    dataUsageGB?: number;
    dataLimitGB?: number;
    billingHistory?: BillingHistoryItem[];
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email?: string;
  role: UserRole;
  avatarUrl?: string;
  subscriberDetails?: Subscriber;
}

export interface DashboardStats {
  activeUsers: number;
  totalSubscribers: number;
  revenueToday: number;
  vouchersSold: number;
}

export interface Voucher {
  id: string;
  code: string;
  profile: string;
  status: 'Used' | 'Unused';
  usedBy?: string;
  usedDate?: string;
}

export interface Profile {
  id: string;
  name: string;
  price: number;
  speedLimit: string; // e.g., '10M/10M'
  dataLimit: string; // e.g., '50GB'
  validityDays: number;
}

export interface PppoeSession {
  id: string;
  username: string;
  ipAddress: string;
  uptime: string;
  dataUsage: string; // e.g., '1.2GB'
}

export interface MikroTikSettings {
    ip: string;
    username: string;
    password?: string;
}

export interface MikroTikStatus {
    version: string;
    uptime: string;
    cpuLoad: number;
    activeUsers: number;
}

export type ConnectionMode = 'Mock' | 'Real';

export interface AppSettings {
    connectionMode: ConnectionMode;
}
