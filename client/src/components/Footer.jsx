import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const email = import.meta.env.VITE_CONTACT_EMAIL || 'francisinfo@schalom.com';
  const phone = import.meta.env.VITE_CONTACT_PHONE || '+237 6XX XXX XXX';

  return (
    <footer className="bg-forest-950 text-forest-50">
      <div className="container-max px-6 md:px-10 lg:px-16 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-semibold text-white mb-4">
            <span className="w-8 h-8 border-2 border-forest-500 flex items-center justify-center text-forest-500 text-sm rotate-45">
              <span className="-rotate-45">S</span>
            </span>
            SCHALOM
          </div>
          <p className="text-sm text-forest-100/70 leading-relaxed">
            Construction & Real Estate Company. Placeholder company description   replace with
            SCHALOM's official profile.
          </p>
          <div className="flex gap-3 mt-6">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <span
                key={i}
                className="w-9 h-9 rounded-full border border-forest-700 flex items-center justify-center text-forest-200/60"
                title="Social account placeholder  add real link"
              >
                <Icon size={16} />
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="eyebrow text-forest-300 mb-4">Navigate</h4>
          <ul className="space-y-2 text-sm text-forest-100/80">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/services" className="hover:text-white">Services</Link></li>
            <li><Link to="/properties" className="hover:text-white">Properties</Link></li>
            <li><Link to="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-forest-300 mb-4">Services</h4>
          <ul className="space-y-2 text-sm text-forest-100/80">
            <li>Construction</li>
            <li>Property Development</li>
            <li>Real Estate</li>
            <li>Renovation & Remodeling</li>
            <li>Property Management</li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-forest-300 mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-forest-100/80">
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> Buea, Cameroon (Tarred Malingo)</li>
            <li className="flex items-center gap-2"><Phone size={16} /> {phone}</li>
            <li className="flex items-center gap-2"><Mail size={16} /> {email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-forest-800">
        <div className="container-max px-6 md:px-10 lg:px-16 py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-forest-200/60">
          <p>&copy; {year} SCHALOM Construction & Real Estate Company. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
