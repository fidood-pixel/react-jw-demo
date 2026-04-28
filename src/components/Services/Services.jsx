import { servicesData } from '../../data/servicesData';
import ServiceCard from './ServiceCard';

/**
 * Services / Solutions section.
 * Renders a heading block with a decorative spinner,
 * and a grid of service cards from data.
 */
const Services = () => (
  <section id="solutions" className="py-40 px-6 bg-[#f8fafc]">
    <div className="max-w-7xl mx-auto">
      {/* Header Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 md:gap-20 items-center mb-32">
        <div className="lg:col-span-2">
          <h2 className="text-5xl md:text-8xl font-black text-brand-navy tracking-tighter mb-8 italic leading-none uppercase">
            Recruitment <br /> Expertise.
          </h2>
          <p className="text-slate-500 text-xl font-medium leading-relaxed max-w-xl">
            Comprehensive staffing services tailored to the unique speed and
            technical demands of the global tech industry.
          </p>
        </div>

        {/* Decorative spinner */}
        <div className="hidden lg:flex justify-end">
          <div className="w-24 h-24 rounded-full border-2 border-slate-200 flex items-center justify-center animate-spin-slow">
            <div className="w-2 h-2 bg-brand-teal rounded-full" />
          </div>
        </div>
      </div>

      {/* Service Cards Grid — rendered from data (DRY) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {servicesData.map(({ id, Icon, title, description }) => (
          <ServiceCard
            key={id}
            Icon={Icon}
            title={title}
            description={description}
          />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
