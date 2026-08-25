import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SEO from '../../components/SEO';

export default function AdminLogin() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(form.email, form.password);
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 flex items-center justify-center px-6">
      <SEO title="Admin Login" />
      <div className="w-full max-w-sm bg-white rounded-sm p-8 shadow-xl">
        <div className="text-center mb-8">
          <p className="font-display text-2xl text-forest-900">SCHALOM</p>
          <p className="text-sm text-stone-500 mt-1">Admin Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm"
          />
          <input
            required type="password" placeholder="Password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm"
          />
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Signing in...' : <>Sign In <LogIn size={16} /></>}
          </button>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
        </form>
        <p className="text-center text-sm text-stone-500 mt-6">
          Setting up SCHALOM for the first time? <Link to="/admin/register" className="text-forest-800 font-medium">Create the first admin account</Link>
        </p>
      </div>
    </div>
  );
}
