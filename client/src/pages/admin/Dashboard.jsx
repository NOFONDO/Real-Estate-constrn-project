import { Link } from 'react-router-dom';
import { Building2, HardHat, Inbox, MessageSquareQuote } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import StatusBadge from '../../components/StatusBadge';

const cards = [
  { key: 'properties', label: 'Properties', icon: Building2, to: '/admin/properties' },
  { key: 'projects', label: 'Projects', icon: HardHat, to: '/admin/projects' },
  { key: 'newEnquiries', label: 'New Enquiries', icon: Inbox, to: '/admin/enquiries' },
  { key: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote, to: '/admin/testimonials' },
];

export default function Dashboard() {
  const { data, loading, error } = useFetch('/dashboard/stats');

  if (loading) return <Loader label="Loading dashboard..." />;
  if (error) return <ErrorMessage message={error} />;

  const { counts, recentEnquiries, recentProperties } = data.data;

  return (
    <div>
      <h1 className="font-display text-2xl text-stone-900 mb-8">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map(({ key, label, icon: Icon, to }) => (
          <Link key={key} to={to} className="card p-6 hover:border-forest-400 transition-colors">
            <Icon className="text-forest-700 mb-3" size={22} />
            <p className="text-2xl font-display text-stone-900">{counts[key]}</p>
            <p className="text-sm text-stone-500">{label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h2 className="font-display text-lg text-stone-900 mb-4">Recent Enquiries</h2>
          <div className="space-y-3">
            {recentEnquiries.length === 0 && <p className="text-sm text-stone-400">No enquiries yet.</p>}
            {recentEnquiries.map((e) => (
              <div key={e._id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0">
                <div>
                  <p className="text-sm font-medium text-stone-900">{e.name}</p>
                  <p className="text-xs text-stone-500">{e.email}</p>
                </div>
                <StatusBadge status={e.status} />
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-display text-lg text-stone-900 mb-4">Recent Properties</h2>
          <div className="space-y-3">
            {recentProperties.length === 0 && <p className="text-sm text-stone-400">No properties yet.</p>}
            {recentProperties.map((p) => (
              <div key={p._id} className="flex items-center justify-between border-b border-stone-100 pb-3 last:border-0">
                <div className="flex items-center gap-3">
                  <img src={p.mainImage} alt="" className="w-10 h-10 rounded-sm object-cover bg-stone-100" />
                  <p className="text-sm font-medium text-stone-900">{p.title}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
