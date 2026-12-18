import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './AuthContext';
import ProtectedRoute from './ProtectedRoute';
import { login } from './authService';

describe('authService', () => {
  it('resolves the demo user', async () => {
    await expect(login('demo', 'password123')).resolves.toMatchObject({ username: 'demo' });
  });
  it('rejects wrong credentials', async () => {
    await expect(login('demo', 'nope')).rejects.toThrow('Invalid username or password');
  });
});

function Probe() {
  const { user } = useAuth();
  return <p>{user ? `hello ${user.username}` : 'anonymous'}</p>;
}

describe('AuthProvider', () => {
  it('restores a stored user', () => {
    sessionStorage.setItem('auth.user', JSON.stringify({ name: 'A', username: 'a', email: 'a@x.io' }));
    render(<AuthProvider><Probe /></AuthProvider>);
    expect(screen.getByText('hello a')).toBeInTheDocument();
  });
  it('ignores corrupt storage', () => {
    sessionStorage.setItem('auth.user', '{bad');
    render(<AuthProvider><Probe /></AuthProvider>);
    expect(screen.getByText('anonymous')).toBeInTheDocument();
  });
});

describe('ProtectedRoute', () => {
  it('redirects to login when signed out', () => {
    render(
      <MemoryRouter initialEntries={['/profile']}>
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<p>login page</p>} />
            <Route path="/profile" element={<ProtectedRoute><p>secret</p></ProtectedRoute>} />
          </Routes>
        </AuthProvider>
      </MemoryRouter>,
    );
    expect(screen.getByText('login page')).toBeInTheDocument();
  });
});
