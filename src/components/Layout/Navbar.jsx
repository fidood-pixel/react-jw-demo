import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import useScroll from '../../hooks/useScroll';
import Logo from '../common/Logo';
import MobileMenu from './MobileMenu';
import styles from './Navbar.module.css';

/**
 * Fixed navigation bar with glassmorphism effect on scroll.
 * Toggles between transparent (hero overlay) and glass states.
 */
const Navbar = () => {
  const isScrolled = useScroll(50);
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleMobile = () => setMobileOpen((prev) => !prev);
  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed w-full z-[100] transition-all duration-700 px-6 md:px-12 ${
          isScrolled
            ? `${styles.glassNav} py-4 shadow-lg text-brand-navy`
            : 'py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 cursor-pointer group">
            <div className="w-10 h-10 transition-transform duration-700 group-hover:rotate-[360deg]">
              <Logo fill={isScrolled ? '#0B2F52' : 'currentColor'} />
            </div>
            <span className="font-black text-2xl tracking-tighter">
              JW TECH
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-10 text-[11px] font-black uppercase tracking-[0.2em]">
            <a
              href="#solutions"
              className="hover:text-brand-teal transition-colors"
            >
              Solutions
            </a>
            <a
              href="#about"
              className="hover:text-brand-teal transition-colors"
            >
              About
            </a>
            <a
              href="#career"
              className="hover:text-brand-teal transition-colors"
            >
              Career
            </a>
            <button
              id="nav-cta"
              className={`px-8 py-3 rounded-full font-black border-2 transition-all ${
                isScrolled
                  ? 'bg-brand-navy text-white border-brand-navy hover:bg-brand-teal hover:border-brand-teal'
                  : 'border-white text-white hover:bg-white hover:text-brand-navy'
              }`}
            >
              CONTACT
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden"
            id="mobile-toggle"
            onClick={toggleMobile}
            aria-label="Toggle mobile menu"
          >
            {mobileOpen ? (
              <X className="w-8 h-8" />
            ) : (
              <Menu className="w-8 h-8" />
            )}
          </button>
        </div>
      </nav>

      <MobileMenu isOpen={mobileOpen} onClose={closeMobile} />
    </>
  );
};

export default Navbar;
