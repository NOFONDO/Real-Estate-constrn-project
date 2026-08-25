import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import useFetch from '../hooks/useFetch';

export default function Services() {
  const { data, loading, error } = useFetch('/services');

  return (
    <>
      <SEO title="Services" description="Construction, property development, real estate and property management services from SCHALOM." />

      <section className="bg-forest-950 text-white section pt-32">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">What We Offer</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">
            Construction and real-estate services under one roof
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-max">
          {loading && <Loader />}
          {error && <ErrorMessage message={error} />}
          {!loading && !error && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(data?.data || []).map((s) => (
                <div id={s.slug} key={s._id} className="scroll-mt-24">
                  <ServiceCard service={s} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
