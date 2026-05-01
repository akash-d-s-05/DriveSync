import { Lead, LeadSource, LeadStatus, User } from './types';

export const MOCK_USERS: User[] = [
  { id: 'u1', name: 'Alex Rivera', role: 'Sales', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 'u2', name: 'Jordan Smith', role: 'Sales', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
  { id: 'u3', name: 'Sarah Connor', role: 'Manager', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'l1',
    customerName: 'James Wilson',
    email: 'james.w@example.com',
    phone: '+1 555-0101',
    source: LeadSource.GOOGLE,
    status: LeadStatus.NEW,
    createdAt: Date.now() - 3600000 * 2,
    assignedTo: 'u1',
    notes: [],
    carModelInterest: 'Tesla Model 3'
  },
  {
    id: 'l2',
    customerName: 'Emma Davis',
    email: 'emma.d@example.com',
    phone: '+1 555-0102',
    source: LeadSource.FACEBOOK,
    status: LeadStatus.CONTACTED,
    createdAt: Date.now() - 3600000 * 24,
    assignedTo: 'u2',
    notes: [
      { id: 'n1', content: 'Interested in long-range version. Scheduled call for Tuesday.', authorId: 'u2', authorName: 'Jordan Smith', createdAt: Date.now() - 3600000 * 3 }
    ],
    carModelInterest: 'BMW i4'
  },
  {
    id: 'l3',
    customerName: 'Robert Brown',
    email: 'rob.b@example.com',
    phone: '+1 555-0103',
    source: LeadSource.WEBSITE,
    status: LeadStatus.QUALIFIED,
    createdAt: Date.now() - 3600000 * 48,
    assignedTo: 'u1',
    notes: [],
    carModelInterest: 'Audi Q8 e-tron'
  },
  {
    id: 'l4',
    customerName: 'Sophia Lee',
    email: 'sophia.l@example.com',
    phone: '+1 555-0104',
    source: LeadSource.OFFLINE,
    status: LeadStatus.NEW,
    createdAt: Date.now() - 3600000 * 1,
    notes: [],
    carModelInterest: 'Mercedes EQE'
  },
  {
    id: 'l5',
    customerName: 'Michael Chen',
    email: 'm.chen@example.com',
    phone: '+1 555-0105',
    source: LeadSource.TWITTER,
    status: LeadStatus.NOT_INTERESTED,
    createdAt: Date.now() - 3600000 * 72,
    notes: [],
    carModelInterest: 'Porsche Taycan'
  }
];

export const STATUS_COLORS: Record<LeadStatus, string> = {
  [LeadStatus.NEW]: 'bg-blue-100 text-blue-700 border-blue-200',
  [LeadStatus.CONTACTED]: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  [LeadStatus.QUALIFIED]: 'bg-purple-100 text-purple-700 border-purple-200',
  [LeadStatus.NEGOTIATION]: 'bg-orange-100 text-orange-700 border-orange-200',
  [LeadStatus.WON]: 'bg-green-100 text-green-700 border-green-200',
  [LeadStatus.LOST]: 'bg-red-100 text-red-700 border-red-200',
  [LeadStatus.NOT_INTERESTED]: 'bg-gray-100 text-gray-700 border-gray-200',
};
