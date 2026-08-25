import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, ClipboardCheck, Compass, FileSearch, Hammer, MapPinned,
  ShieldCheck, HandHeart, Layers, MessagesSquare, Target,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import PropertyCard from '../components/PropertyCard';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';
import Loader from '../components/Loader';
import WhatsAppButton from '../components/WhatsAppButton';
import useFetch from '../hooks/useFetch';
import { WHATSAPP_MESSAGES } from '../utils/whatsapp';

const processSteps = [
  { n: '01', title: 'Consultation', desc: 'Understand the client\u2019s requirements.', icon: MessagesSquare },
  { n: '02', title: 'Planning', desc: 'Evaluate requirements, site and project scope.', icon: ClipboardCheck },
  { n: '03', title: 'Design', desc: 'Develop the project concept and plans.', icon: Compass },
  { n: '04', title: 'Construction', desc: 'Execute the project with professional coordination.', icon: Hammer },
  { n: '05', title: 'Quality Control', desc: 'Inspect completed work.', icon: ShieldCheck },
  { n: '06', title: 'Handover', desc: 'Deliver the completed project to the client.', icon: Target },
];

const buildSteps = [
  'Initial Consultation', 'Site Assessment', 'Design & Planning', 'Cost Estimation',
  'Construction', 'Quality Inspection', 'Project Handover',
];

const whyChoose = [
  { title: 'Quality Workmanship', desc: 'Careful execution at every stage of the build.', icon: Hammer },
  { title: 'Professional Service', desc: 'A dedicated team from first call to handover.', icon: HandHeart },
  { title: 'Transparent Communication', desc: 'Clear updates throughout your project.', icon: MessagesSquare },
  { title: 'Client-Centered Approach', desc: 'Your requirements shape every decision.', icon: Target },
  { title: 'Attention to Detail', desc: 'Precision from foundation to finishing.', icon: Layers },
  { title: 'Reliable Project Management', desc: 'Coordinated timelines and accountable teams.', icon: ClipboardCheck },
];

export default function Home() {
  const { data: services, loading: loadingServices } = useFetch('/services');
  const { data: properties, loading: loadingProperties } = useFetch('/properties/featured');
  const { data: projects, loading: loadingProjects } = useFetch('/projects/featured');
  const { data: testimonials, loading: loadingTestimonials } = useFetch('/testimonials');

  return (
    <>
      <SEO
        title="Building Quality. Creating Communities."
        description="SCHALOM Construction & Real Estate Company delivers professional construction, property development and real-estate solutions across Cameroon."
      />

      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-950">
        <div className="absolute inset-0 bg-blueprint bg-blueprint opacity-30" />
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2069"
            alt="Modern construction site at golden hour"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/70 to-forest-950/40" />
        </div>

        <div className="relative container-max px-6 md:px-10 lg:px-16 pt-28 pb-32 md:pt-40 md:pb-44">
          <p className="eyebrow text-forest-300 mb-6 animate-fade-up">Schalom Construction &amp; Real Estate Company</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl text-white leading-[1.05] max-w-4xl animate-fade-up">
            Building Quality.<br /> Creating Communities.
          </h1>
          <p className="mt-6 text-lg text-forest-100/80 max-w-xl animate-fade-up">
            Professional construction, property development and real-estate solutions designed around your vision.
          </p>
          <div className="mt-10 flex flex-wrap gap-4 animate-fade-up">
            <Link to="/properties" className="btn-white">
              Explore Properties <ArrowRight size={18} />
            </Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-medium px-6 py-3.5 rounded-sm hover:bg-white/10 transition-colors">
              Start Your Project <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>

        <div className="relative border-t border-white/10 bg-forest-950/60 backdrop-blur">
          <div className="container-max px-6 md:px-10 lg:px-16 py-5 flex flex-wrap gap-x-10 gap-y-3 text-sm text-forest-100/70">
            <span>Residential &amp; Commercial Construction</span>
            <span>Property Development</span>
            <span>Real-Estate Consultation</span>
            <span>Renovation &amp; Remodeling</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="section">
        <div className="container-max grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-stone-900 leading-tight">
              A construction and real-estate partner built around your vision.
            </h2>
            <p className="mt-5 text-stone-500 leading-relaxed">
              SCHALOM brings together construction expertise and real-estate knowledge to guide clients from
              the first consultation through to project handover whether that means building on land you
              already own or finding the right property to invest in.
              <span className="block mt-3 text-sm text-stone-400 font-mono">
                [Placeholder  replace with SCHALOM's official company profile.]
              </span>
            </p>
            <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-forest-800 font-medium">
              Learn more about us <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img className="rounded-sm h-64 w-full object-cover mt-8" loading="lazy"
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200" alt="Residential development" />
            <img className="rounded-sm h-64 w-full object-cover" loading="lazy"
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200" alt="Modern architecture" />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-stone-100">
        <div className="container-max">
          <SectionHeading
            eyebrow="What We Do"
            title="Construction and real-estate services under one roof"
            description="From breaking ground to closing a sale, SCHALOM supports every stage of the build and buy journey."
          />
          {loadingServices ? (
            <Loader />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {(services?.data || []).slice(0, 8).map((s) => (
                <ServiceCard key={s._id} service={s} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURED PROPERTIES */}
      <section className="section">
        <div className="container-max">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
            <SectionHeading
              eyebrow="Real Estate"
              title="Featured Properties"
              description="A selection of current listings available for sale and rent."
            />
            <Link to="/properties" className="btn-outline">
              View All Properties <ArrowRight size={16} />
            </Link>
          </div>
          {loadingProperties ? (
            <Loader />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(properties?.data || []).map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONSTRUCTION PROJECTS */}
      <section className="section bg-forest-950">
        <div className="container-max">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
            <SectionHeading
              eyebrow="Our Work"
              title="Construction Projects"
              description="Residential and commercial projects underway or recently completed."
              align="left"
            />
            <Link to="/projects" className="inline-flex items-center gap-2 text-forest-200 font-medium hover:text-white">
              View All Projects <ArrowRight size={16} />
            </Link>
          </div>
          {loadingProjects ? (
            <Loader />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(projects?.data || []).map((p) => (
                <ProjectCard key={p._id} project={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* BUILD WITH SCHALOM */}
      <section className="section">
        <div className="container-max grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow mb-3">Custom Build</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-stone-900 leading-tight">
              Have Your Own Land? Let's Build Your Vision.
            </h2>
            <p className="mt-5 text-stone-500 leading-relaxed">
              Already own a plot? SCHALOM provides professional construction assistance from site
              assessment through to handover, keeping you informed at every stage.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary">Start Your Construction Project <ArrowRight size={16} /></Link>
              <WhatsAppButton floating={false} message={WHATSAPP_MESSAGES.construction} label="Discuss Your Project" />
            </div>
          </div>
          <ol className="space-y-4">
            {buildSteps.map((step, i) => (
              <li key={step} className="flex items-center gap-4 p-4 border border-stone-200 rounded-sm">
                <span className="font-mono text-sm text-forest-700 w-8">{String(i + 1).padStart(2, '0')}</span>
                <span className="text-stone-800 font-medium">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WHY CHOOSE SCHALOM */}
      <section className="section bg-stone-100">
        <div className="container-max">
          <SectionHeading eyebrow="Why SCHALOM" title="Built on trust, delivered with care" align="center" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="card p-8">
                <Icon className="text-forest-700 mb-4" size={26} />
                <h3 className="font-display text-lg text-stone-900 mb-2">{title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section">
        <div className="container-max">
          <SectionHeading
            eyebrow="How We Work"
            title="Our Process"
            description="A consistent, transparent sequence from first conversation to final handover."
          />
          <div className="grid md:grid-cols-3 gap-8">
            {processSteps.map(({ n, title, desc, icon: Icon }) => (
              <div key={n} className="relative pl-6 border-l-2 border-forest-100">
                <span className="font-mono text-xs text-forest-500">{n}</span>
                <div className="flex items-center gap-3 mt-2 mb-2">
                  <Icon size={20} className="text-forest-800" />
                  <h3 className="font-display text-lg text-stone-900">{title}</h3>
                </div>
                <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section bg-stone-100">
        <div className="container-max">
          <SectionHeading eyebrow="Client Feedback" title="What clients say" align="center" />
          {loadingTestimonials ? (
            <Loader />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {(testimonials?.data || []).map((t) => (
                <TestimonialCard key={t._id} testimonial={t} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-forest-800 text-white">
        <div className="container-max px-6 md:px-10 lg:px-16 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-2">Ready to build or invest?</h2>
            <p className="text-forest-100/80">Find a property or start a construction project with SCHALOM today.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link to="/properties" className="btn-white">Find a Property</Link>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border border-white/40 text-white font-medium px-6 py-3.5 rounded-sm hover:bg-white/10 transition-colors">
              Start a Project
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
