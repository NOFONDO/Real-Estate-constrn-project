import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import SEO from '../components/SEO';
import WhatsAppButton from '../components/WhatsAppButton';
import api from '../services/api';

const services = [
  'Construction', 'Real Estate', 'Property Purchase', 'Land',
  'Renovation', 'Property Management', 'Consultation', 'Other',
];

const initialForm = { name: '', email: '', phone: '', subject: '', service: 'Other', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState({ submitting: false, success: null, error: null });

  const email = import.meta.env.VITE_CONTACT_EMAIL || 'info@schalom.com';
  const phone = import.meta.env.VITE_CONTACT_PHONE || '+237 6XX XXX XXX';

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });
    try {
      await api.post('/enquiries', form);
      setStatus({ submitting: false, success: 'Your enquiry has been submitted successfully. We will get back to you shortly.', error: null });
      setForm(initialForm);
    } catch (err) {
      setStatus({ submitting: false, success: null, error: err.message || 'Unable to submit your enquiry. Please try again.' });
    }
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch with SCHALOM Construction & Real Estate Company for construction, property or consultation enquiries." />

      <section className="bg-forest-950 text-white section pt-32 pb-16">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">Get In Touch</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">Let's Talk About Your Project</h1>
        </div>
      </section>

      <section className="section pt-16">
        <div className="container-max grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6 flex items-start gap-4">
              <Mail className="text-forest-700 mt-1" size={22} />
              <div>
                <p className="font-medium text-stone-900">Email</p>
                <p className="text-stone-500 text-sm">{email}</p>
              </div>
            </div>
            <div className="card p-6 flex items-start gap-4">
              <Phone className="text-forest-700 mt-1" size={22} />
              <div>
                <p className="font-medium text-stone-900">Phone</p>
                <p className="text-stone-500 text-sm">{phone}</p>
              </div>
            </div>
            <div className="card p-6 flex items-start gap-4">
              <MapPin className="text-forest-700 mt-1" size={22} />
              <div>
                <p className="font-medium text-stone-900">Address</p>
                <p className="text-stone-500 text-sm">Placeholder address  update with SCHALOM's real office location.</p>
              </div>
            </div>
            <WhatsAppButton floating={false} />
          </div>

          <form onSubmit={handleSubmit} className="lg:col-span-3 card p-8 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <input required name="name" placeholder="Full name" value={form.name} onChange={handleChange} className="border border-stone-200 rounded-sm px-4 py-3 text-sm" />
              <input required type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} className="border border-stone-200 rounded-sm px-4 py-3 text-sm" />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} className="border border-stone-200 rounded-sm px-4 py-3 text-sm" />
              <input name="subject" placeholder="Subject" value={form.subject} onChange={handleChange} className="border border-stone-200 rounded-sm px-4 py-3 text-sm" />
            </div>
            <select name="service" value={form.service} onChange={handleChange} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm">
              {services.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <textarea required name="message" placeholder="Tell us about your project or enquiry..." rows={6} value={form.message} onChange={handleChange} className="w-full border border-stone-200 rounded-sm px-4 py-3 text-sm" />
            <button type="submit" disabled={status.submitting} className="btn-primary">
              {status.submitting ? 'Sending...' : <>Send Message <Send size={16} /></>}
            </button>
            {status.success && <p className="text-sm text-forest-700">{status.success}</p>}
            {status.error && <p className="text-sm text-red-600">{status.error}</p>}
          </form>
        </div>
      </section>
    </>
  );
}
