import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { summaryCards } from '../data/mockData';

export default function DashboardPage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = () => {
    signOut();
    navigate('/login', { replace: true });
  };

  return (
    <main className="dashboard">
      <header>
        <h1>Welcome, {user?.name}</h1>
        <button type="button" onClick={handleSignOut}>
          Sign out
        </button>
      </header>
      <section className="cards" aria-label="Summary">
        {summaryCards.map((c) => (
          <div className="card" key={c.label}>
            <span className="card-label">{c.label}</span>
            <span className="card-value">{c.value}</span>
          </div>
        ))}
      </section>
    </main>
  );
}
