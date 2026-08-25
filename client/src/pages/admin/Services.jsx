import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/admin/Modal';

const iconOptions = ['HardHat', 'Home', 'Building2', 'KeyRound', 'MapPin', 'Hammer', 'ClipboardList', 'ShieldCheck', 'Wrench'];

const emptyForm = { title: '', description: '', details: '', icon: 'Hammer', order: 0, active: true };

export default function AdminServices() {
  const { data, loading, error, refetch } = useFetch('/services');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setFormError(null); setModalOpen(true); };
  const openEdit = (s) => {
    setEditing(s);
    setForm({ title: s.title, description: s.description, details: s.details || '', icon: s.icon, order: s.order, active: s.active });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const payload = { ...form, order: Number(form.order) || 0 };
      if (editing) await api.put(`/services/${editing._id}`, payload);
      else await api.post('/services', payload);
      setModalOpen(false);
      refetch();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await api.delete(`/services/${id}`);
    refetch();
  };

  const toggleActive = async (s) => {
    await api.put(`/services/${s._id}`, { active: !s.active });
    refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-stone-900">Services</h1>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={16} /> Add Service</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        (data?.data || []).length === 0 ? (
          <EmptyState title="No services yet" action={<button onClick={openCreate} className="btn-primary">Add Service</button>} />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-stone-500 text-left">
                <tr><th className="px-4 py-3">Service</th><th className="px-4 py-3">Order</th><th className="px-4 py-3">Active</th><th className="px-4 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody>
                {data.data.map((s) => (
                  <tr key={s._id} className="border-t border-stone-100">
                    <td className="px-4 py-3 font-medium text-stone-900">{s.title}</td>
                    <td className="px-4 py-3 text-stone-600">{s.order}</td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleActive(s)} className={`text-xs px-2 py-1 rounded-full ${s.active ? 'bg-forest-100 text-forest-800' : 'bg-stone-200 text-stone-600'}`}>
                        {s.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right space-x-3">
                      <button onClick={() => openEdit(s)} className="text-forest-700"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(s._id)} className="text-red-600"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Service' : 'Add Service'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <textarea required placeholder="Short description" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <textarea placeholder="Full details (optional)" rows={3} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <div className="grid grid-cols-2 gap-4">
            <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              {iconOptions.map((i) => <option key={i} value={i}>{i}</option>)}
            </select>
            <input type="number" placeholder="Order" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          </div>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active</label>
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving...' : 'Save Service'}</button>
        </form>
      </Modal>
    </div>
  );
}
