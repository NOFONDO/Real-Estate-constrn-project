import * as Icons from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  const Icon = Icons[service.icon] || Icons.Hammer;

  return (
    <div className="card p-8 flex flex-col gap-4 h-full hover:border-forest-300 transition-colors">
      <div className="w-12 h-12 rounded-sm bg-forest-100 text-forest-800 flex items-center justify-center">
        <Icon size={22} />
      </div>
      <h3 className="font-display text-lg text-stone-900">{service.title}</h3>
      <p className="text-sm text-stone-500 leading-relaxed flex-1">{service.description}</p>
      <Link
        to={`/services#${service.slug}`}
        className="text-sm font-medium text-forest-800 inline-flex items-center gap-1 hover:gap-2 transition-all"
      >
        Learn More <ArrowRight size={15} />
      </Link>
    </div>
  );
}
