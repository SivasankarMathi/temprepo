export interface User {
  name: string;
  username: string;
  email: string;
}

export interface SummaryCard {
  label: string;
  value: number;
}

export const mockUsers: (User & { password: string })[] = [
  { name: 'Demo User', username: 'demo', email: 'demo@example.com', password: 'password123' },
  { name: 'Admin User', username: 'admin', email: 'admin@example.com', password: 'admin123' },
];

export const summaryCards: SummaryCard[] = [
  { label: 'Projects', value: 12 },
  { label: 'Tasks', value: 48 },
  { label: 'Messages', value: 7 },
];
