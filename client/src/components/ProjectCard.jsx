import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ProjectCard({ project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group relative block overflow-hidden rounded-sm h-96"
    >
      <img
        src={project.coverImage || project.images?.[0]?.url}
        alt={project.title}
        loading="lazy"
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
      <div className="absolute top-4 left-4">
        <StatusBadge status={project.status} />
      </div>
      <div className="absolute bottom-0 p-6 text-white">
        <p className="eyebrow text-forest-200 mb-2">{project.category}</p>
        <h3 className="font-display text-xl leading-snug mb-1">{project.title}</h3>
        <p className="text-sm text-white/70 flex items-center gap-1"><MapPin size={14} /> {project.location}</p>
      </div>
    </Link>
  );
}
