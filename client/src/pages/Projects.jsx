import { useState } from 'react';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import useFetch from '../hooks/useFetch';

const statuses = ['Completed', 'Ongoing', 'Upcoming'];
const categories = ['Residential', 'Commercial', 'Renovation', 'Land Development', 'Other'];

export default function Projects() {
  const [status, setStatus] = useState('');
  const [category, setCategory] = useState('');

  const params = {
    ...(status && { status }),
    ...(category && { category }),
    limit: 50,
  };

  const { data, loading, error } = useFetch('/projects', { params });

  return (
    <>
      <SEO title="Our Projects" description="Explore residential and commercial construction projects by SCHALOM Construction & Real Estate Company." />

      <section className="bg-forest-950 text-white section pt-32 pb-16">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">Our Work</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">Construction Projects</h1>
        </div>
      </section>

      <section className="section pt-12">
        <div className="container-max">
          <div className="flex flex-wrap gap-3 mb-10">
            <button onClick={() => setStatus('')} className={`px-4 py-2 rounded-full text-sm border ${!status ? 'bg-forest-800 text-white border-forest-800' : 'border-stone-200 text-stone-600'}`}>All Status</button>
            {statuses.map((s) => (
              <button key={s} onClick={() => setStatus(s)} className={`px-4 py-2 rounded-full text-sm border ${status === s ? 'bg-forest-800 text-white border-forest-800' : 'border-stone-200 text-stone-600'}`}>{s}</button>
            ))}
            <span className="w-px bg-stone-200 mx-1" />
            <button onClick={() => setCategory('')} className={`px-4 py-2 rounded-full text-sm border ${!category ? 'bg-forest-800 text-white border-forest-800' : 'border-stone-200 text-stone-600'}`}>All Categories</button>
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-full text-sm border ${category === c ? 'bg-forest-800 text-white border-forest-800' : 'border-stone-200 text-stone-600'}`}>{c}</button>
            ))}
          </div>

          {loading && <Loader label="Loading projects..." />}
          {error && <ErrorMessage message="Unable to load projects. Please try again." />}
          {!loading && !error && (
            (data?.data || []).length === 0 ? (
              <EmptyState title="No projects match these filters" />
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {data.data.map((p) => <ProjectCard key={p._id} project={p} />)}
              </div>
            )
          )}
        </div>
      </section>
    </>
  );
}
