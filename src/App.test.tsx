import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './auth/AuthContext';
import * as authService from './auth/authService';

function setup(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </MemoryRouter>,
  );
}

async function signIn(username: string, password: string) {
  const user = userEvent.setup();
  if (username) await user.type(screen.getByLabelText('Username'), username);
  if (password) await user.type(screen.getByLabelText('Password'), password);
  await user.click(screen.getByRole('button', { name: 'Sign in' }));
}

describe('authService', () => {
  it('returns the user without password on success', () => {
    const u = authService.login('demo', 'password123');
    expect(u).toEqual({ name: 'Demo User', username: 'demo', email: 'demo@example.com' });
  });
  it('returns null on failure', () => {
    expect(authService.login('demo', 'nope')).toBeNull();
  });
  it('ignores corrupt storage', () => {
    sessionStorage.setItem('tes-dashboard-user', '{bad');
    expect(authService.loadSession()).toBeNull();
  });
});

describe('login flow', () => {
  it('shows the login page with masked password when signed out', () => {
    setup('/');
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
  });

  it('validates empty fields', async () => {
    setup('/login');
    await signIn('', '');
    expect(screen.getByText('Username is required')).toBeInTheDocument();
    expect(screen.getByText('Password is required')).toBeInTheDocument();
  });

  it('rejects wrong credentials', async () => {
    setup('/login');
    await signIn('demo', 'wrong');
    expect(screen.getByRole('alert')).toHaveTextContent('Invalid username or password');
  });

  it('signs in, shows dashboard, survives remount, and signs out', async () => {
    const { unmount } = setup('/login');
    await signIn('demo', 'password123');
    expect(screen.getByText('Welcome, Demo User')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
    expect(sessionStorage.getItem('tes-dashboard-user')).not.toContain('password');

    unmount();
    setup('/dashboard');
    expect(screen.getByText('Welcome, Demo User')).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: 'Sign out' }));
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(sessionStorage.getItem('tes-dashboard-user')).toBeNull();
  });

  it('submits with Enter', async () => {
    setup('/login');
    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Username'), 'admin');
    await user.type(screen.getByLabelText('Password'), 'admin123{Enter}');
    expect(screen.getByText('Welcome, Admin User')).toBeInTheDocument();
  });

  it('redirects to login when signed out', () => {
    setup('/dashboard');
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });
});
