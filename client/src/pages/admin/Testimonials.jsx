import { useState } from 'react';
import { Plus, Pencil, Trash2, Check, X as XIcon, Star } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import Modal from '../../components/admin/Modal';

const emptyForm = { clientName: '', message: '', service: '', rating: 5, isSample: false, approved: false };

export default function AdminTestimonials() {
  const { data, loading, error, refetch } = useFetch('/testimonials');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setFormError(null); setModalOpen(true); };
  const openEdit = (t) => {
    setEditing(t);
    setForm({ clientName: t.clientName, message: t.message, service: t.service || '', rating: t.rating, isSample: t.isSample, approved: t.approved });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const payload = { ...form, rating: Number(form.rating) };
      if (editing) await api.put(`/testimonials/${editing._id}`, payload);
      else await api.post('/testimonials', payload);
      setModalOpen(false);
      refetch();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    await api.delete(`/testimonials/${id}`);
    refetch();
  };

  const toggleApproved = async (t) => {
    await api.put(`/testimonials/${t._id}`, { approved: !t.approved });
    refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-stone-900">Testimonials</h1>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={16} /> Add Testimonial</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        (data?.data || []).length === 0 ? (
          <EmptyState title="No testimonials yet" action={<button onClick={openCreate} className="btn-primary">Add Testimonial</button>} />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.data.map((t) => (
              <div key={t._id} className="card p-6">
                <div className="flex gap-1 text-forest-600 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill={i < t.rating ? 'currentColor' : 'none'} />)}
                </div>
                <p className="text-sm text-stone-600 italic mb-3">"{t.message}"</p>
                <p className="font-medium text-stone-900 text-sm">{t.clientName}</p>
                {t.service && <p className="text-xs text-stone-500 mb-3">{t.service}</p>}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-stone-100">
                  <button onClick={() => toggleApproved(t)} className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${t.approved ? 'bg-forest-100 text-forest-800' : 'bg-stone-200 text-stone-600'}`}>
                    {t.approved ? <Check size={12} /> : <XIcon size={12} />} {t.approved ? 'Approved' : 'Pending'}
                  </button>
                  <div className="space-x-3">
                    <button onClick={() => openEdit(t)} className="text-forest-700"><Pencil size={15} /></button>
                    <button onClick={() => handleDelete(t._id)} className="text-red-600"><Trash2 size={15} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Testimonial' : 'Add Testimonial'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Client name" value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <textarea required placeholder="Testimonial message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <input placeholder="Service / project (optional)" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <select value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
            {[5, 4, 3, 2, 1].map((r) => <option key={r} value={r}>{r} star{r > 1 ? 's' : ''}</option>)}
          </select>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.isSample} onChange={(e) => setForm({ ...form, isSample: e.target.checked })} /> Sample / placeholder</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.approved} onChange={(e) => setForm({ ...form, approved: e.target.checked })} /> Approved (visible on site)</label>
          </div>
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving...' : 'Save Testimonial'}</button>
        </form>
      </Modal>
    </div>
  );
}
