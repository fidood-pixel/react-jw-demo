import { useState, useEffect } from 'react';

/**
 * Custom hook that tracks whether the page has been scrolled
 * past a given threshold (in pixels).
 *
 * @param {number} threshold - Scroll offset in px to trigger the state change.
 * @returns {boolean} - `true` when scrollY > threshold.
 */
const useScroll = (threshold = 50) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    // Check on mount in case the page is already scrolled
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
};

export default useScroll;
