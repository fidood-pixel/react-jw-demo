import { statsData } from '../../data/statsData';

/**
 * Stats section — dark navy band showcasing key metrics.
 * Renders dynamically from statsData with divider styling.
 */
const Stats = () => (
  <section className="py-32 px-6 bg-brand-navy text-white relative overflow-hidden">
    {/* Decorative blurred teal glow */}
    <div className="absolute top-[-50%] right-[-10%] w-[800px] h-[800px] bg-brand-teal rounded-full blur-[150px] opacity-20" />

    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-20 relative z-10">
      {statsData.map(({ id, label, value, description }, index) => (
        <div
          key={id}
          className={`space-y-4 ${
            index > 0 ? 'border-l border-white/10 pl-0 md:pl-20' : ''
          }`}
        >
          <div className="text-[10px] font-black uppercase tracking-[0.4em] text-brand-teal">
            {label}
          </div>
          <div className="text-8xl font-black tracking-tighter italic">
            {value}
          </div>
          <div className="text-lg text-slate-400">{description}</div>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;
