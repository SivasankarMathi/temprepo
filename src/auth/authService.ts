export interface User {
  name: string;
  username: string;
  email: string;
}

const DEMO_PASSWORD = 'password123';
const DEMO_USER: User = {
  name: 'Demo User',
  username: 'demo',
  email: 'demo@example.com',
};

export async function login(username: string, password: string): Promise<User> {
  if (username === DEMO_USER.username && password === DEMO_PASSWORD) {
    return { ...DEMO_USER };
  }
  throw new Error('Invalid username or password');
}
