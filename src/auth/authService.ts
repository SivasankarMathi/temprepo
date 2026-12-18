import { mockUsers, User } from '../data/mockData';

const STORAGE_KEY = 'tes-dashboard-user';

export function login(username: string, password: string): User | null {
  const match = mockUsers.find((u) => u.username === username && u.password === password);
  if (!match) return null;
  const { password: _password, ...user } = match;
  return user;
}

export function saveSession(user: User): void {
  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function clearSession(): void {
  sessionStorage.removeItem(STORAGE_KEY);
}

export function loadSession(): User | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const user = JSON.parse(raw);
    if (user && typeof user.name === 'string' && typeof user.username === 'string') {
      return user as User;
    }
  } catch {
    // corrupt value: treat as signed out
  }
  return null;
}
