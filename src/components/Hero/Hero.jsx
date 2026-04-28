import { TrendingUp, ChevronLeft, ChevronRight } from 'lucide-react';
import useSlider from '../../hooks/useSlider';
import { slidesData } from '../../data/slidesData';
import styles from './Hero.module.css';

/**
 * Full-viewport hero section with auto-playing image slider.
 *
 * DOM Persistence: ALL slides remain mounted at all times so their
 * CSS transitions can execute fully in both directions.
 *
 * Animation: The `.slide` base class carries the transition property.
 * The `.active` modifier class toggles opacity + scale values,
 * replicating the original homepage.html "zoom-in / fade-out" effect.
 */
const Hero = () => {
  const { currentSlide, nextSlide, prevSlide } = useSlider(
    slidesData.length,
    6000
  );

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      {/* Slider container — position: relative anchor for absolute slides */}
      <div className="relative h-full w-full">
        {slidesData.map((slide, index) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={slide.id}
              className={`${styles.slide} ${isActive ? styles.active : ''}`}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/50 z-10" />

              {/* Background Image */}
              <img
                src={slide.image}
                alt=""
                className="w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex items-center justify-center text-white px-6">
                <div
                  className={`max-w-7xl w-full ${
                    slide.align === 'center' ? 'text-center' : ''
                  }`}
                >
                  {/* Badge */}
                  {slide.badge && (
                    <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8">
                      <TrendingUp className="w-3 h-3 text-brand-teal" />
                      {slide.badge}
                    </div>
                  )}

                  {/* Heading */}
                  <h1 className="text-5xl sm:text-7xl md:text-[10rem] font-black leading-[0.85] md:leading-[0.8] tracking-tighter mb-8 italic">
                    {slide.heading}
                  </h1>

                  {/* Description */}
                  <p
                    className={`text-lg text-white/80 max-w-xl leading-relaxed mb-10 ${
                      slide.align === 'center' ? 'mx-auto' : ''
                    }`}
                  >
                    {slide.description}
                  </p>

                  {/* CTAs */}
                  {slide.showCtas && (
                    <div className="flex gap-4">
                      <button className="bg-brand-teal px-10 py-5 rounded-full font-black text-xs tracking-widest uppercase hover:bg-white hover:text-brand-navy transition-all">
                        Hire Talent
                      </button>
                      <button className="border border-white/30 px-10 py-5 rounded-full font-black text-xs tracking-widest uppercase hover:bg-white hover:text-brand-navy transition-all">
                        Search Roles
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-12 right-12 z-30 hidden sm:flex gap-4">
        <button
          onClick={prevSlide}
          aria-label="Previous slide"
          className="p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all backdrop-blur-md"
        >
          <ChevronLeft />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Next slide"
          className="p-4 rounded-full border border-white/20 text-white hover:bg-white hover:text-black transition-all backdrop-blur-md"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Hero;
