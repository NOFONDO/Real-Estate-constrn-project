import { useState } from 'react';
import { Trash2, Search } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/admin/Modal';

const statuses = ['New', 'Contacted', 'In Progress', 'Completed', 'Archived'];
const statusStyles = {
  New: 'bg-forest-100 text-forest-800',
  Contacted: 'bg-amber-100 text-amber-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Completed: 'bg-stone-200 text-stone-600',
  Archived: 'bg-stone-100 text-stone-400',
};

export default function AdminEnquiries() {
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const params = { ...(statusFilter && { status: statusFilter }), ...(search && { search }) };
  const { data, loading, error, refetch } = useFetch('/enquiries', { params });
  const [selected, setSelected] = useState(null);

  const updateStatus = async (id, status) => {
    await api.patch(`/enquiries/${id}`, { status });
    refetch();
    if (selected?._id === id) setSelected({ ...selected, status });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    await api.delete(`/enquiries/${id}`);
    setSelected(null);
    refetch();
  };

  return (
    <div>
      <h1 className="font-display text-2xl text-stone-900 mb-8">Enquiries</h1>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex items-center gap-2 border border-stone-200 rounded-sm px-3 bg-white">
          <Search size={15} className="text-stone-400" />
          <input placeholder="Search enquiries..." value={search} onChange={(e) => setSearch(e.target.value)} className="py-2.5 outline-none text-sm" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm bg-white">
          <option value="">All Statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        (data?.data || []).length === 0 ? (
          <EmptyState title="No enquiries found" />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-stone-500 text-left">
                <tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Date</th><th className="px-4 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody>
                {data.data.map((e) => (
                  <tr key={e._id} className="border-t border-stone-100 hover:bg-stone-50 cursor-pointer" onClick={() => setSelected(e)}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-stone-900">{e.name}</p>
                      <p className="text-xs text-stone-500">{e.email}</p>
                    </td>
                    <td className="px-4 py-3 text-stone-600">{e.service}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${statusStyles[e.status]}`}>{e.status}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-500 text-xs">{new Date(e.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 text-right" onClick={(ev) => ev.stopPropagation()}>
                      <button onClick={() => handleDelete(e._id)} className="text-red-600"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)} title="Enquiry Details">
        {selected && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-stone-500">Name</p>
              <p className="font-medium text-stone-900">{selected.name}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-stone-500">Email</p><p className="text-stone-900">{selected.email}</p></div>
              <div><p className="text-sm text-stone-500">Phone</p><p className="text-stone-900">{selected.phone || '-'}</p></div>
            </div>
            <div><p className="text-sm text-stone-500">Service</p><p className="text-stone-900">{selected.service}</p></div>
            <div><p className="text-sm text-stone-500">Message</p><p className="text-stone-700 whitespace-pre-line">{selected.message}</p></div>
            <div>
              <p className="text-sm text-stone-500 mb-2">Status</p>
              <select value={selected.status} onChange={(e) => updateStatus(selected._id, e.target.value)} className="border border-stone-200 rounded-sm px-3 py-2 text-sm w-full">
                {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
