import { FormEvent, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ username?: string; password?: string }>({});
  const [formError, setFormError] = useState('');

  if (user) return <Navigate to="/profile" replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!username.trim()) next.username = 'Username is required';
    if (!password) next.password = 'Password is required';
    setErrors(next);
    setFormError('');
    if (next.username || next.password) return;
    try {
      await login(username.trim(), password);
      navigate('/profile', { replace: true });
    } catch {
      setFormError('Invalid username or password');
    }
  };

  return (
    <main className="card">
      <h1>Sign in</h1>
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            autoComplete="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            aria-invalid={!!errors.username}
            aria-describedby={errors.username ? 'username-error' : undefined}
          />
          {errors.username && <p id="username-error" className="error">{errors.username}</p>}
        </div>
        <div className="field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && <p id="password-error" className="error">{errors.password}</p>}
        </div>
        {formError && <p role="alert" className="error">{formError}</p>}
        <button type="submit">Sign in</button>
      </form>
      <section className="help" aria-labelledby="help-heading">
        <h2 id="help-heading">Need help?</h2>
        <ul>
          <li>Demo account: username <code>demo</code>, password <code>password123</code>.</li>
          <li>Both fields are required.</li>
          <li>After signing in you will see your profile details.</li>
        </ul>
      </section>
    </main>
  );
}
