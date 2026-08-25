import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import StatusBadge from '../components/StatusBadge';
import useFetch from '../hooks/useFetch';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { data, loading, error } = useFetch(`/projects/${slug}`);
  const project = data?.data;
  const [activeImage, setActiveImage] = useState(0);

  if (loading) return <Loader label="Loading project..." />;
  if (error || !project) return <ErrorMessage message="Unable to load this project. Please try again." />;

  const images = project.images?.length ? project.images : [{ url: project.coverImage, alt: project.title }];

  return (
    <>
      <SEO title={project.title} description={project.description?.slice(0, 150)} />

      <section className="pt-24 md:pt-28">
        <div className="container-max px-6 md:px-10 lg:px-16">
          <div className="rounded-sm overflow-hidden h-[420px] bg-stone-100 mb-3">
            <img src={images[activeImage]?.url} alt={images[activeImage]?.alt || project.title} className="w-full h-full object-cover" />
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`h-20 w-28 shrink-0 rounded-sm overflow-hidden border-2 ${activeImage === i ? 'border-forest-700' : 'border-transparent'}`}>
                  <img src={img.url} alt={img.alt || ''} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section pt-10 max-w-3xl">
        <div className="container-max">
          <div className="flex items-center gap-3 mb-3">
            <StatusBadge status={project.status} />
            <span className="text-xs eyebrow">{project.category}</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl text-stone-900 mb-3">{project.title}</h1>
          <div className="flex flex-wrap gap-6 text-sm text-stone-500 mb-8">
            <span className="flex items-center gap-1"><MapPin size={16} /> {project.location}</span>
            {project.completionDate && (
              <span className="flex items-center gap-1"><Calendar size={16} /> {new Date(project.completionDate).toLocaleDateString()}</span>
            )}
          </div>
          <p className="text-stone-500 leading-relaxed whitespace-pre-line">{project.description}</p>
          {project.isDemo && (
            <p className="mt-6 text-xs font-mono text-stone-400">This is demo content for layout purposes  not a verified SCHALOM project.</p>
          )}
          <Link to="/projects" className="mt-10 inline-block text-forest-800 font-medium">&larr; Back to all projects</Link>
        </div>
      </section>
    </>
  );
}
