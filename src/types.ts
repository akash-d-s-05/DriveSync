
export enum LeadStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  QUALIFIED = 'Qualified',
  NEGOTIATION = 'Negotiation',
  WON = 'Won',
  LOST = 'Lost',
  NOT_INTERESTED = 'Not Interested'
}

export enum LeadSource {
  FACEBOOK = 'Facebook',
  TWITTER = 'Twitter',
  GOOGLE = 'Google',
  WEBSITE = 'Website',
  OFFLINE = 'Offline',
  REFERRAL = 'Referral'
}

export interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  source: LeadSource;
  status: LeadStatus;
  createdAt: number;
  assignedTo?: string; // User ID
  notes: Note[];
  carModelInterest: string;
  lastContactedAt?: number;
}

export interface Note {
  id: string;
  content: string;
  authorId: string;
  authorName: string;
  createdAt: number;
}

export interface User {
  id: string;
  name: string;
  role: 'Sales' | 'Manager';
  avatar?: string;
}
