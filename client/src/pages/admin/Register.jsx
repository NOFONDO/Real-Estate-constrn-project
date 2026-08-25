import { useState } from 'react';
import { Navigate, useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import SEO from '../../components/SEO';
import api from '../../services/api';

// Registration is only open when no admin account exists yet (first-run
// bootstrap). After that, new accounts must be created from inside the
// admin dashboard by an existing admin - this page still works for that
// case if an admin is already logged in, but is not publicly self-serve.
export default function AdminRegister() {
  const { user, refresh } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  if (user && !done) return <Navigate to="/admin" replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await api.post('/auth/register', {
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setDone(true);
      await refresh();
      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-forest-950 flex items-center justify-center px-6">
      <SEO title="Admin Registration" />
      <div className="w-full max-w-sm bg-white rounded-sm p-8 shadow-xl">
        <div className="text-center mb-8">
          <p className="font-display text-2xl text-forest-900">SCHALOM</p>
          <p className="text-sm text-stone-500 mt-1">Create Admin Account</p>
          <p className="text-xs text-stone-400 mt-2 font-mono">
            Only available for the first account, or when creating additional accounts as a logged-in admin.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm" />
          <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm" />
          <input required type="password" minLength={8} placeholder="Password (min. 8 characters)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm" />
          <input required type="password" placeholder="Confirm password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm" />
          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? 'Creating account...' : <>Create Account <UserPlus size={16} /></>}
          </button>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
        </form>
        <p className="text-center text-sm text-stone-500 mt-6">
          Already have an account? <Link to="/admin/login" className="text-forest-800 font-medium">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
