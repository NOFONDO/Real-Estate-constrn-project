import { Link } from 'react-router-dom';
import { BedDouble, Bath, Ruler, MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

function formatPrice(price, unit = 'XAF') {
  return `${unit} ${Number(price).toLocaleString()}`;
}

export default function PropertyCard({ property }) {
  return (
    <Link
      to={`/properties/${property.slug}`}
      className="card group overflow-hidden flex flex-col hover:shadow-lg transition-shadow duration-300"
    >
      <div className="relative h-56 overflow-hidden bg-stone-100">
        <img
          src={property.mainImage || property.images?.[0]?.url}
          alt={property.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3">
          <StatusBadge status={property.status} />
        </div>
        <div className="absolute top-3 right-3 bg-white/90 text-forest-900 text-xs font-mono px-2 py-1 rounded">
          {property.transactionType}
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-lg text-stone-900 leading-snug">{property.title}</h3>
          <p className="text-sm text-stone-500 flex items-center gap-1 mt-1">
            <MapPin size={14} /> {property.location?.city}
          </p>
        </div>

        <p className="font-semibold text-forest-800">{formatPrice(property.price, property.priceUnit)}</p>

        <div className="flex items-center gap-4 text-xs text-stone-500 mt-auto pt-3 border-t border-stone-100">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1"><BedDouble size={14} /> {property.bedrooms}</span>
          )}
          {property.bathrooms > 0 && (
            <span className="flex items-center gap-1"><Bath size={14} /> {property.bathrooms}</span>
          )}
          {property.size > 0 && (
            <span className="flex items-center gap-1"><Ruler size={14} /> {property.size} m²</span>
          )}
        </div>
      </div>
    </Link>
  );
}
