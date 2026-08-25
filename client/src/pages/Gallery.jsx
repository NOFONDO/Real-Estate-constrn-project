import { useMemo, useState } from 'react';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';

const filters = ['All', 'Residential', 'Commercial', 'Renovation', 'Land Development'];

export default function Gallery() {
  const [active, setActive] = useState('All');
  const { data, loading, error } = useFetch('/projects', { params: { limit: 100 } });

  const images = useMemo(() => {
    const projects = data?.data || [];
    return projects
      .filter((p) => active === 'All' || p.category === active)
      .flatMap((p) => (p.images?.length ? p.images : [{ url: p.coverImage }]).map((img) => ({ ...img, project: p.title, category: p.category })));
  }, [data, active]);

  return (
    <>
      <SEO title="Gallery" description="Browse photos of SCHALOM's construction projects, completed buildings and architectural work." />

      <section className="bg-forest-950 text-white section pt-32 pb-16">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">Visual Gallery</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">Project Gallery</h1>
        </div>
      </section>

      <section className="section pt-12">
        <div className="container-max">
          <div className="flex flex-wrap gap-3 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setActive(f)} className={`px-4 py-2 rounded-full text-sm border ${active === f ? 'bg-forest-800 text-white border-forest-800' : 'border-stone-200 text-stone-600'}`}>{f}</button>
            ))}
          </div>

          {loading && <Loader label="Loading gallery..." />}
          {error && <ErrorMessage message="Unable to load the gallery. Please try again." />}
          {!loading && !error && (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
              {images.map((img, i) => (
                <div key={i} className="break-inside-avoid rounded-sm overflow-hidden bg-stone-100">
                  <img src={img.url} alt={img.alt || img.project} loading="lazy" className="w-full h-auto object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
