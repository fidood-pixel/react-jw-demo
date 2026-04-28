import { footerLinks } from '../../data/footerData';

/**
 * Site footer with brand, navigation columns, and copyright.
 */
const Footer = () => (
  <footer className="bg-brand-navy text-white pt-40 pb-16 px-6">
    <div className="max-w-7xl mx-auto">
      {/* Top Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-20 mb-32">
        {/* Brand Block */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-3">
            <span className="font-black text-3xl tracking-tighter italic">
              JW <span className="text-brand-teal">TECH</span>
            </span>
          </div>
          <p className="text-slate-400 font-medium max-w-sm">
            Empowering global businesses through digital workforce excellence
            and strategic IT recruitment.
          </p>
        </div>

        {/* Link Columns — rendered from data */}
        {footerLinks.map(({ heading, links }) => (
          <div key={heading}>
            <h4 className="font-black uppercase tracking-[0.3em] text-[10px] text-brand-teal mb-8">
              {heading}
            </h4>
            <ul className="space-y-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
              {links.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="hover:text-white transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Copyright */}
      <div className="pt-16 border-t border-white/5 text-center md:text-left text-[10px] font-black uppercase tracking-[0.5em] text-slate-500">
        © {new Date().getFullYear()} JW DIGITAL WORK FORCE. ALL RIGHTS
        RESERVED.
      </div>
    </div>
  </footer>
);

export default Footer;
