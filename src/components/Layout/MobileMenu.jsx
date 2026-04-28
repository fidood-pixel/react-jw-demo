/**
 * Full-screen mobile menu overlay.
 * Slides in from the bottom when toggled.
 *
 * @param {boolean} isOpen - Whether the menu is visible.
 * @param {() => void} onClose - Callback to close the menu (used on link click).
 */
const MobileMenu = ({ isOpen, onClose }) => {
  const links = [
    { label: 'Solutions', href: '#solutions' },
    { label: 'About', href: '#about' },
    { label: 'Career', href: '#career' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <div
      id="mobile-menu"
      className={`fixed inset-0 z-[95] bg-white transition-transform duration-500 md:hidden flex flex-col items-center justify-center gap-10 ${
        isOpen ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {links.map(({ label, href }) => (
        <a
          key={href}
          href={href}
          onClick={onClose}
          className="text-4xl font-black text-brand-navy tracking-tighter uppercase"
        >
          {label}
        </a>
      ))}
    </div>
  );
};

export default MobileMenu;
