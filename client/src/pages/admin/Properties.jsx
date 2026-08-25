import { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import ErrorMessage from '../../components/ErrorMessage';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import Modal from '../../components/admin/Modal';
import ImageUploader from '../../components/admin/ImageUploader';

const propertyTypes = ['House', 'Apartment', 'Villa', 'Land', 'Commercial', 'Office', 'Shop', 'Other'];
const statuses = ['Available', 'Reserved', 'Sold', 'Rented'];

const emptyForm = {
  title: '', description: '', propertyType: 'House', transactionType: 'Sale',
  price: '', city: '', address: '', bedrooms: 0, bathrooms: 0, size: '', landSize: '',
  features: '', status: 'Available', featured: false, published: true, images: [],
};

export default function AdminProperties() {
  const { data, loading, error, refetch } = useFetch('/properties', { params: { limit: 100 } });
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);

  const openCreate = () => { setEditing(null); setForm(emptyForm); setFormError(null); setModalOpen(true); };

  const openEdit = (p) => {
    setEditing(p);
    setForm({
      title: p.title, description: p.description, propertyType: p.propertyType, transactionType: p.transactionType,
      price: p.price, city: p.location?.city || '', address: p.location?.address || '',
      bedrooms: p.bedrooms, bathrooms: p.bathrooms, size: p.size || '', landSize: p.landSize || '',
      features: (p.features || []).join(', '), status: p.status, featured: p.featured, published: p.published,
      images: p.images || [],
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
        title: form.title,
        description: form.description,
        propertyType: form.propertyType,
        transactionType: form.transactionType,
        price: Number(form.price),
        location: { city: form.city, address: form.address },
        bedrooms: Number(form.bedrooms) || 0,
        bathrooms: Number(form.bathrooms) || 0,
        size: form.size ? Number(form.size) : undefined,
        landSize: form.landSize ? Number(form.landSize) : undefined,
        features: form.features.split(',').map((f) => f.trim()).filter(Boolean),
        status: form.status,
        featured: form.featured,
        published: form.published,
        images: form.images,
        mainImage: form.images[0]?.url,
      };

      if (editing) {
        await api.put(`/properties/${editing._id}`, payload);
      } else {
        await api.post('/properties', payload);
      }
      setModalOpen(false);
      refetch();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property? This cannot be undone.')) return;
    await api.delete(`/properties/${id}`);
    refetch();
  };

  const togglePublish = async (id) => {
    await api.patch(`/properties/${id}/publish`);
    refetch();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-2xl text-stone-900">Properties</h1>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={16} /> Add Property</button>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && (
        (data?.data || []).length === 0 ? (
          <EmptyState title="No properties yet" description="Add your first property listing." action={<button onClick={openCreate} className="btn-primary">Add Property</button>} />
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-stone-100 text-stone-500 text-left">
                <tr>
                  <th className="px-4 py-3">Property</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Published</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.data.map((p) => (
                  <tr key={p._id} className="border-t border-stone-100">
                    <td className="px-4 py-3 flex items-center gap-3">
                      <img src={p.mainImage} alt="" className="w-10 h-10 rounded-sm object-cover bg-stone-100" />
                      <span className="font-medium text-stone-900">{p.title}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600">{p.propertyType} · {p.transactionType}</td>
                    <td className="px-4 py-3 text-stone-600">{p.priceUnit} {Number(p.price).toLocaleString()}</td>
                    <td className="px-4 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-4 py-3">
                      <button onClick={() => togglePublish(p._id)} className="text-stone-500 hover:text-forest-700">
                        {p.published ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right space-x-3">
                      <button onClick={() => openEdit(p)} className="text-forest-700 hover:text-forest-900"><Pencil size={16} /></button>
                      <button onClick={() => handleDelete(p._id)} className="text-red-600 hover:text-red-800"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Property' : 'Add Property'} wide>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <textarea required placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          <div className="grid grid-cols-2 gap-4">
            <select value={form.propertyType} onChange={(e) => setForm({ ...form, propertyType: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              {propertyTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select value={form.transactionType} onChange={(e) => setForm({ ...form, transactionType: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              <option value="Sale">Sale</option>
              <option value="Rent">Rent</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input required type="number" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
            <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm">
              {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
            <input required placeholder="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            <input type="number" placeholder="Bedrooms" value={form.bedrooms} onChange={(e) => setForm({ ...form, bedrooms: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
            <input type="number" placeholder="Bathrooms" value={form.bathrooms} onChange={(e) => setForm({ ...form, bathrooms: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
            <input type="number" placeholder="Size m²" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
            <input type="number" placeholder="Land size m²" value={form.landSize} onChange={(e) => setForm({ ...form, landSize: e.target.value })} className="border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
          </div>
          <input placeholder="Features (comma separated)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />

          <ImageUploader images={form.images} onChange={(images) => setForm({ ...form, images })} />

          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} /> Featured</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} /> Published</label>
          </div>

          {formError && <p className="text-sm text-red-600">{formError}</p>}
          <button type="submit" disabled={saving} className="btn-primary w-full">{saving ? 'Saving...' : 'Save Property'}</button>
        </form>
      </Modal>
    </div>
  );
}
