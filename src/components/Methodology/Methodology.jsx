import { CheckCircle2 } from 'lucide-react';

/**
 * Methodology / About section.
 * Contains the process description, feature badges, and a client testimonial.
 */

const features = [
  { label: 'Proprietary Database' },
  { label: 'Technical Vetting' },
];

const Methodology = () => (
  <section id="about" className="py-40 px-6 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-32">
      {/* Left Column — Description */}
      <div className="w-full lg:w-1/2 space-y-12">
        <div className="space-y-4">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-brand-teal">
            The Methodology
          </span>
          <h2 className="text-6xl md:text-7xl font-black text-brand-navy leading-[0.9] tracking-tighter uppercase italic">
            Demystifying <br /> the process.
          </h2>
        </div>

        <p className="text-slate-500 text-xl font-medium leading-relaxed">
          Our goal is to address your concerns and empower you with knowledge to
          embark on a journey of organizational growth. We power up your
          reliability through strategic human capital.
        </p>

        {/* Feature Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {features.map(({ label }) => (
            <div
              key={label}
              className="flex items-center gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100"
            >
              <CheckCircle2 className="text-brand-teal w-6 h-6" />
              <span className="font-bold text-brand-navy text-xs uppercase tracking-widest">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Column — Testimonial */}
      <div className="w-full lg:w-1/2 relative">
        <div className="bg-white rounded-[4rem] p-16 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-50 relative z-10">
          <p className="text-3xl font-bold text-brand-navy leading-snug mb-12 italic">
            &ldquo;Reliability is our standard. They understood our technical
            needs within hours, not weeks.&rdquo;
          </p>
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-navy to-brand-teal rounded-full" />
            <div>
              <div className="font-black text-lg text-brand-navy uppercase tracking-tight">
                CTO, Global Tech Corp
              </div>
              <div className="text-[10px] text-brand-teal uppercase font-black tracking-[0.2em] mt-1">
                Client Testimonial
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Methodology;
