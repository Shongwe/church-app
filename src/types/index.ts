export type ModalType =
  | 'visit'
  | 'directions'
  | 'register'
  | 'contact'
  | 'auth'
  | 'salvation'
  | null;
export interface EventItem {
  id: string;
  month: string;
  day: string;
  title: string;
  location: string;
  time: string;
  description: string;
}

export interface DoctrineItem {
  title: string;
  scripture: string;
  summary: string;
}

export type MemberRole = 'member' | 'admin';

export interface Member {
  fullName: string;
  email: string;
  phone?: string;
  role: MemberRole;
}

export type OfferingCategory =
  | 'Monthly Bundled Offering'
  | 'Tithe'
  | 'Free Will'
  | 'Bible College Offering'
  | 'Goshen Offering'
  | 'Children Ministry'
  | 'Fathers Ministry'
  | 'Ladies Ministry'
  | 'Gentlemen Ministry'
  | 'Direct Project Offering'
  | 'Pastors Offering';

export interface OfferingAllocation {
  category: OfferingCategory;
  amount: number;
}

export interface OfferingRecord {
  id: string;
  categories: OfferingCategory[];
  breakdown: OfferingAllocation[];
  totalAmount: number;
  currency: 'SZL' | 'ZAR';
  method: 'Mobile Money' | 'EFT / Bank Transfer' | 'Card';
  referenceNote?: string;
  createdAt: string;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  body: string;
  createdAt?: string;
}

export interface MediaItem {
  id: string;
  title: string;
  speakerOrCategory: string;
  dateLabel: string;
  summary: string;
  mediaUrl?: string;
  createdAt?: string;
}