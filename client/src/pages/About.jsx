import { Eye, Target, HeartHandshake, Award, Users, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import SectionHeading from '../components/SectionHeading';

const values = [
  { title: 'Integrity', desc: 'Placeholder — describe SCHALOM\u2019s commitment to honest, transparent dealings.', icon: ShieldCheck },
  { title: 'Quality', desc: 'Placeholder — describe SCHALOM\u2019s quality standards.', icon: Award },
  { title: 'Client Focus', desc: 'Placeholder — describe how SCHALOM centers client needs.', icon: Users },
  { title: 'Community', desc: 'Placeholder — describe SCHALOM\u2019s relationship with the communities it builds in.', icon: HeartHandshake },
];

export default function About() {
  return (
    <>
      <SEO title="About Us" description="Learn about SCHALOM Construction & Real Estate Company — our mission, vision and approach." />

      <section className="bg-forest-950 text-white section pt-32">
        <div className="container-max text-center">
          <p className="eyebrow text-forest-300 mb-4">About Us</p>
          <h1 className="font-display text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">
            A construction and real-estate company built on quality and trust.
          </h1>
        </div>
      </section>

      <section className="section">
        <div className="container-max grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="eyebrow mb-3">Who We Are</p>
            <h2 className="text-2xl md:text-3xl font-semibold text-stone-900 mb-4">Placeholder company profile</h2>
            <p className="text-stone-500 leading-relaxed">
              This section is reserved for SCHALOM's official company profile who founded the company,
              what it does day to day, and the markets it serves. Replace this placeholder text with
              real, verified information before launch.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1541123437800-1bb1317badc2?q=80&w=1400"
            alt="Construction team reviewing plans on site"
            loading="lazy"
            className="rounded-sm w-full h-80 object-cover"
          />
        </div>
      </section>

      <section className="section bg-stone-100">
        <div className="container-max grid md:grid-cols-2 gap-8">
          <div className="card p-10">
            <Target className="text-forest-700 mb-4" size={28} />
            <h3 className="font-display text-xl text-stone-900 mb-3">Our Mission</h3>
            <p className="text-stone-500 leading-relaxed font-mono text-sm">
              [Placeholder insert SCHALOM's official mission statement.]
            </p>
          </div>
          <div className="card p-10">
            <Eye className="text-forest-700 mb-4" size={28} />
            <h3 className="font-display text-xl text-stone-900 mb-3">Our Vision</h3>
            <p className="text-stone-500 leading-relaxed font-mono text-sm">
              [Placeholder  insert SCHALOM's official vision statement.]
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-max">
          <SectionHeading eyebrow="What Guides Us" title="Our Values" align="center" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ title, desc, icon: Icon }) => (
              <div key={title} className="text-center px-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-forest-100 text-forest-800 flex items-center justify-center mb-4">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-lg text-stone-900 mb-2">{title}</h3>
                <p className="text-sm text-stone-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest-800 text-white">
        <div className="container-max grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-2xl mb-3">Why Choose SCHALOM</h3>
            <p className="text-forest-100/80 leading-relaxed">
              Placeholder outline the concrete reasons clients choose to build and invest with SCHALOM.
            </p>
          </div>
          <div>
            <h3 className="font-display text-2xl mb-3">Our Commitment to Quality</h3>
            <p className="text-forest-100/80 leading-relaxed">
              Placeholder  describe SCHALOM's quality control practices and standards on every project.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
