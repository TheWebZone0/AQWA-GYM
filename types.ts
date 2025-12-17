export type Language = 'en' | 'ar';

export type Gender = 'Male' | 'Female';

export type PlanType = 'Monthly' | 'Quarterly' | 'Yearly';

export type SubscriptionStatus = 'Active' | 'Expired' | 'Suspended';

export interface Subscription {
  id: string;
  memberId: string;
  planType: PlanType;
  startDate: string; // ISO Date
  endDate: string; // ISO Date
  cost: number;
  status: SubscriptionStatus;
  paid: boolean;
}

export interface Member {
  id: string;
  fullName: string;
  gender: Gender;
  phoneNumber: string;
  age: number;
  joinDate: string;
  currentSubscriptionId?: string; // Link to active sub
  photoUrl?: string;
}

// Combined type for UI display
export interface MemberWithSubscription extends Member {
  subscription?: Subscription;
}

export interface DashboardStats {
  totalMembers: number;
  activeSubscriptions: number;
  expiredSubscriptions: number;
  revenue: number;
  menCount: number;
  womenCount: number;
}
