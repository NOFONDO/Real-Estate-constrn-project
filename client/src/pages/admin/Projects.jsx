import { useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/admin/Modal';
import ImageUploader from '../../components/admin/ImageUploader';

const categories = ['Residential', 'Commercial', 'Renovation', 'Land Development', 'Other'];
const statuses = ['Completed', 'Ongoing', 'Upcoming'];

const emptyForm = {
  title: '', description: '', location: '', category: 'Residential',
  status: 'Ongoing', completionDate: '', featured: false, published: true, images: [],
};

export default function AdminProjects() {
  const { data, loading, error, refetch } = useFetch('/projects', { params: { limit: 100 } });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setFormError(null); setModalOpen(true); };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title, description: p.description, location: p.location, category: p.category,
      status: p.status, completionDate: p.completionDate ? p.completionDate.slice(0, 10) : '',
      featured: p.featured, published: p.published, images: p.images || [],
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);
    try {
      const payload = {
        ...form,
        completionDate: form.completionDate || undefined,
        coverImage: form.images[0]?.url,
      };
      if (editing) await api.put(`/projects/${editing._id}`, payload);
      else await api.post('/projects', payload);
      setModalOpen(false);
      refetch();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/projects/${id}`);
    refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-stone-900">Projects</h1>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={16} /> Add Project</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        (data?.data || []).length === 0 ? (
          <EmptyState title="No projects yet" action={<button onClick={openCreate} className="btn-primary">Add Project</button>} />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-stone-500 text-left">
                <tr><th className="px-4 py-3">Project</th><th className="px-4 py-3">Category</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr>
              </thead>
              <tbody>
                {data.data.map((p) => (
                  <tr key={p._id} className="border-t border-stone-100">
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img src={p.coverImage} alt="" className="w-10 h-10 rounded-sm object-cover bg-stone-100" />
                      <span className="font-medium text-stone-900">{p.title}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600">{p.category}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3 text-right space-x-3">
                      <button onClick={() => openEdit(p)} className="text-forest-700"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(p._id)} className="text-red-600"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Project' : 'Add Project'} wide>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <textarea required placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <input required placeholder="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <div className="grid grid-cols-2 gap-4">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <input type="date" value={form.completionDate} onChange={(e) => setForm({ ...form, completionDate: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <ImageUploader images={form.images} onChange={(images) => setForm({ ...form, images })} />
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Published</label>
          </div>
          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving...' : 'Save Project'}</button>
        </form>
      </Modal>
    </div>
  );
}
