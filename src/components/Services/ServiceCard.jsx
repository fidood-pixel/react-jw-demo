import styles from './ServiceCard.module.css';

/**
 * Individual service card with expanding teal background on hover.
 *
 * @param {React.ComponentType} Icon - Lucide icon component.
 * @param {string} title - Card title.
 * @param {string} description - Card body text.
 */
const ServiceCard = ({ Icon, title, description }) => (
  <div
    className={`${styles.card} group relative p-10 bg-white rounded-[3rem] border border-slate-100 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-250`}
  >
    {/* Expanding background circle */}
    <div
      className={`${styles.bgCircle} absolute top-0 right-0 w-32 h-32 bg-brand-teal/5 rounded-bl-[5rem] transition-all duration-250 z-0`}
    />

    {/* Content */}
    <div className="relative z-10">
      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-white/20 group-hover:text-white transition-colors">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-2xl font-black mb-4 text-brand-navy group-hover:text-white transition-colors">
        {title}
      </h3>
      <p className="text-slate-500 text-sm group-hover:text-white/80 transition-colors">
        {description}
      </p>
    </div>
  </div>
);

export default ServiceCard;
