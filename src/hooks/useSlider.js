import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook to manage a cyclic slider/carousel.
 *
 * @param {number} totalSlides - Total number of slides.
 * @param {number} intervalMs  - Auto-play interval in milliseconds (0 to disable).
 * @returns {{ currentSlide: number, nextSlide: () => void, prevSlide: () => void }}
 */
const useSlider = (totalSlides, intervalMs = 6000) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Auto-play effect with cleanup
  useEffect(() => {
    if (intervalMs <= 0) return;

    const timer = setInterval(nextSlide, intervalMs);
    return () => clearInterval(timer);
  }, [nextSlide, intervalMs]);

  return { currentSlide, nextSlide, prevSlide };
};

export default useSlider;
