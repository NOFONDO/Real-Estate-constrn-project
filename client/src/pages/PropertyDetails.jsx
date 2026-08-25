import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BedDouble, Bath, Ruler, MapPin, Check, Send } from 'lucide-react';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';
import WhatsAppButton from '../components/WhatsAppButton';
import useFetch from '../hooks/useFetch';
import api from '../services/api';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function PropertyDetails() {
  const { slug } = useParams();
  const { data, loading, error } = useFetch(`/properties/${slug}`);
  const property = data?.data;

  const [activeImage, setActiveImage] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState({ submitting: false, success: null, error: null });

  if (loading) return <Loader label="Loading property..." />;
  if (error || !property) return <ErrorMessage message="Unable to load this property. Please try again." />;

  const images = property.images?.length ? property.images : [{ url: property.mainImage, alt: property.title }];

  const submitEnquiry = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });
    try {
      await api.post('/enquiries', {
        ...form,
        subject: `Enquiry about ${property.title}`,
        service: 'Property Purchase',
        propertyId: property._id,
        message: form.message || `I am interested in "${property.title}". Please provide more information.`,
      });
      setStatus({ submitting: false, success: 'Your enquiry has been submitted successfully.', error: null });
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      setStatus({ submitting: false, success: null, error: err.message });
    }
  };

  return (
    <>
      <SEO title={property.title} description={property.description?.slice(0, 150)} />

      {/* Gallery */}
      <section className="pt-24 md:pt-28">
        <div className="container-max px-6 md:px-10 lg:px-16">
          <div className="rounded-sm overflow-hidden h-[420px] bg-stone-100 mb-3">
            <img src={images[activeImage]?.url} alt={images[activeImage]?.alt || property.title} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`h-20 w-28 shrink-0 rounded-sm overflow-hidden border-2 ${
                    activeImage === i ? 'border-forest-700' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt={img.alt || ''} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section pt-10">
        <div className="container-max grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-3">
              <StatusBadge status={property.status} />
              <span className="text-xs font-mono text-stone-400">Ref: {property.referenceNumber}</span>
            </div>
            <h1 className="font-display text-3xl md:text-4xl text-stone-900 mb-2">{property.title}</h1>
            <p className="text-stone-500 flex items-center gap-1 mb-6">
              <MapPin size={16} /> {property.location?.address}, {property.location?.city}
            </p>

            <div className="flex flex-wrap gap-8 py-6 border-y border-stone-200 mb-8">
              {property.bedrooms > 0 && (
                <div className="flex items-center gap-2 text-stone-700"><BedDouble size={20} /> {property.bedrooms} Bedrooms</div>
              )}
              {property.bathrooms > 0 && (
                <div className="flex items-center gap-2 text-stone-700"><Bath size={20} /> {property.bathrooms} Bathrooms</div>
              )}
              {property.size > 0 && (
                <div className="flex items-center gap-2 text-stone-700"><Ruler size={20} /> {property.size} m² built</div>
              )}
              {property.landSize > 0 && (
                <div className="flex items-center gap-2 text-stone-700"><Ruler size={20} /> {property.landSize} m² land</div>
              )}
            </div>

            <h2 className="font-display text-xl text-stone-900 mb-3">Description</h2>
            <p className="text-stone-500 leading-relaxed mb-8 whitespace-pre-line">{property.description}</p>

            {property.features?.length > 0 && (
              <>
                <h2 className="font-display text-xl text-stone-900 mb-3">Features</h2>
                <ul className="grid sm:grid-cols-2 gap-3 mb-8">
                  {property.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-stone-600">
                      <Check size={16} className="text-forest-700" /> {f}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="card p-6 bg-stone-100 border-0">
              <p className="text-sm text-stone-500">
                Location shown is approximate. Contact us for the exact address and to arrange a viewing.
              </p>
            </div>
          </div>

          {/* Sidebar: price + enquiry */}
          <div>
            <div className="card p-6 sticky top-28">
              <p className="text-3xl font-display text-forest-800 mb-1">
                {property.priceUnit} {Number(property.price).toLocaleString()}
              </p>
              <p className="text-sm text-stone-400 mb-6">{property.transactionType === 'Rent' ? 'per month' : 'total price'}</p>

              <WhatsAppButton
                floating={false}
                message={WHATSAPP_MESSAGES.property(property.title)}
                label="Chat With Us on WhatsApp"
              />

              <form onSubmit={submitEnquiry} className="mt-6 space-y-3">
                <h3 className="font-medium text-stone-900 mb-1">Request more information</h3>
                <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
                <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
                <input placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
                <textarea placeholder="Message (optional)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} className="w-full border border-stone-200 rounded-sm px-3 py-2.5 text-sm" />
                <button type="submit" disabled={status.submitting} className="btn-primary w-full">
                  {status.submitting ? 'Sending...' : <>Send Enquiry <Send size={16} /></>}
                </button>
                {status.success && <p className="text-sm text-forest-700">{status.success}</p>}
                {status.error && <p className="text-sm text-red-600">{status.error}</p>}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="container-max px-6 md:px-10 lg:px-16 pb-20">
        <Link to="/properties" className="text-forest-800 font-medium">&larr; Back to all properties</Link>
      </section>
    </>
  );
}
