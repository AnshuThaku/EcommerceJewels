import { ChevronLeft, ChevronRight } from 'lucide-react';
import HeroContent from './HeroContent';

const HeroBanner = ({
  image,
  title,
  subtitle,
  onNextSlide,
  onPrevSlide,
  isTablet = false,
  isMobile = false,
}) => {
  const minHeight = isMobile ? 'min-h-[500px]' : isTablet ? 'min-h-[600px]' : 'min-h-[600px]';

  return (
    <div className={`relative w-full ${minHeight} overflow-hidden bg-gradient-to-r from-gray-100 to-gray-50 rounded-2xl group`}>
      {/* Background Image with Zoom Effect */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105"
        style={{
          backgroundImage: `url('${image}')`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <HeroContent title={title} subtitle={subtitle} />
      </div>

      {/* Previous Arrow - Hidden on Mobile */}
      {!isMobile && (
        <button
          onClick={onPrevSlide}
          className="
            absolute left-8 top-1/2 -translate-y-1/2 z-20
            bg-white/20 hover:bg-white/40 backdrop-blur-sm
            text-white rounded-full p-3
            transition-all duration-300
            opacity-0 group-hover:opacity-100
          "
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>
      )}

      {/* Next Arrow - Hidden on Mobile */}
      {!isMobile && (
        <button
          onClick={onNextSlide}
          className="
            absolute right-8 top-1/2 -translate-y-1/2 z-20
            bg-white/20 hover:bg-white/40 backdrop-blur-sm
            text-white rounded-full p-3
            transition-all duration-300
            opacity-0 group-hover:opacity-100
          "
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>
      )}

      {/* Mobile Bottom Arrows */}
      {isMobile && (
        <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-4">
          <button
            onClick={onPrevSlide}
            className="
              bg-white/30 hover:bg-white/50 backdrop-blur-sm
              text-white rounded-full p-2
              transition-all duration-300
            "
            aria-label="Previous slide"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={onNextSlide}
            className="
              bg-white/30 hover:bg-white/50 backdrop-blur-sm
              text-white rounded-full p-2
              transition-all duration-300
            "
            aria-label="Next slide"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default HeroBanner;
