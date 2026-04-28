/**
 * JW Tech SVG Monogram Logo.
 * Renders the custom JW letterform with the teal accent triangle.
 *
 * @param {string} fill - Fill color for the main letterform path.
 * @param {string} className - Additional CSS classes for the SVG container.
 */
const Logo = ({ fill = 'currentColor', className = 'w-full h-full' }) => (
  <svg viewBox="0 0 340 220" className={className}>
    <path
      d="M125,15h40v14h-26v136c0,18-12,35-38,35c-28,0-38-17-38-35v-10h14v10c0,10,6,21,24,21s24-11,24-21V15z M145,15l45,150l45-150l50,150l50-150h-25l-35,110l-40-110h-50l-40,115L115,15H145z"
      fill={fill}
    />
    <path d="M305,15l40,0l-20,50z" fill="#006670" />
  </svg>
);

export default Logo;
