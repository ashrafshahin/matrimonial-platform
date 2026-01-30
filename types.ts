
export enum UserRole {
  SYSTEM_MASTER = 'SYSTEM_MASTER',
  MASTER_MANAGER = 'MASTER_MANAGER',
  STAFF = 'STAFF',
  DIGITAL_MARKETER = 'DIGITAL_MARKETER',
  EMPLOYEE = 'EMPLOYEE',
  CLIENT = 'CLIENT'
}

export enum SubscriptionTier {
  FREE = 'FREE',
  PREMIUM = 'PREMIUM',
  VIP = 'VIP'
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  subscription: SubscriptionTier;
  isVerified: boolean;
  emailVerified: boolean;
  isAuthorizedByAdmin: boolean;
  joinedAt: string;
  avatar?: string;
  bio?: string;
  // Professional / Confidential Data
  nidNumber?: string;
  passportNumber?: string;
  biodataUrl?: string;
  biodataPrivacy?: 'PUBLIC_PREMIUM' | 'PERMISSION_ONLY';
  authorizedBiodataViewers?: string[]; // IDs of users allowed to download
  education?: string;
  profession?: string;
  income?: string;
  familyBackground?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  imageUrl: string;
}

export interface SuccessStory {
  id: string;
  coupleNames: string;
  location: string;
  story: string;
  imageUrl: string;
  date: string;
}

export enum NotificationType {
  MESSAGE = 'MESSAGE',
  INTEREST = 'INTEREST',
  SYSTEM = 'SYSTEM',
  BIODATA_REQUEST = 'BIODATA_REQUEST'
}

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  link: string;
}
