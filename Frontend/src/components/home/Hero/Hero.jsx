import { useState } from 'react';
import HeroBanner from './HeroBanner';
import HeroContent from './HeroContent';
import PromoBanner from './PromoBanner';
import CarouselDots from './CarouselDots';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      mainBannerImage: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&q=80',
      title: 'Elegant Jewellery Collection',
      subtitle: 'Crafted for Every Occasion',
      promoItems: [
        { label: 'New Arrivals', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80' },
        { label: 'Bridal Collection', image: 'https://images.unsplash.com/photo-1515562141207-6811bcb33ce7?w=400&q=80' },
        { label: 'Festive Collection', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80' },
      ],
    },
    {
      id: 2,
      mainBannerImage: 'https://images.unsplash.com/photo-1549887534-7f47e0b83f6f?w=1200&q=80',
      title: 'Diamond Brilliance',
      subtitle: 'Timeless Elegance',
      promoItems: [
        { label: 'Diamond Sets', image: 'https://images.unsplash.com/photo-1514562141207-6811bcb33ce7?w=400&q=80' },
        { label: 'Exclusive Rings', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
        { label: 'Premium Gold', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&q=80' },
      ],
    },
    {
      id: 3,
      mainBannerImage: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&q=80',
      title: 'Precious Moments',
      subtitle: 'Celebrating Life\'s Special Days',
      promoItems: [
        { label: 'Wedding Gold', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80' },
        { label: 'Gemstones', image: 'https://images.unsplash.com/photo-1515562141207-6811bcb33ce7?w=400&q=80' },
        { label: 'Gift Sets', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80' },
      ],
    },
  ];

  const currentSlideData = slides[currentSlide];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="w-full pt-24 pb-12 px-4 lg:px-0 bg-white">
      <div className="max-w-[1600px] mx-auto">
        {/* Hero Container */}
        <div className="relative rounded-2xl overflow-hidden shadow-lg">
          {/* Desktop Layout: Two Column */}
          <div className="hidden lg:flex gap-6 min-h-[600px]">
            {/* Left Section - Main Banner (75%) */}
            <div className="w-3/4">
              <HeroBanner
                image={currentSlideData.mainBannerImage}
                title={currentSlideData.title}
                subtitle={currentSlideData.subtitle}
                onNextSlide={nextSlide}
                onPrevSlide={prevSlide}
              />
            </div>

            {/* Right Section - Promo Banners (25%) */}
            <div className="w-1/4 bg-gradient-to-b from-gray-50 to-white">
              <PromoBanner items={currentSlideData.promoItems} />
            </div>
          </div>

          {/* Tablet Layout: Stacked */}
          <div className="hidden md:block lg:hidden">
            <HeroBanner
              image={currentSlideData.mainBannerImage}
              title={currentSlideData.title}
              subtitle={currentSlideData.subtitle}
              onNextSlide={nextSlide}
              onPrevSlide={prevSlide}
              isTablet={true}
            />
            <PromoBanner items={currentSlideData.promoItems} isTablet={true} />
          </div>

          {/* Mobile Layout: Single Slider */}
          <div className="block md:hidden">
            <HeroBanner
              image={currentSlideData.mainBannerImage}
              title={currentSlideData.title}
              subtitle={currentSlideData.subtitle}
              onNextSlide={nextSlide}
              onPrevSlide={prevSlide}
              isMobile={true}
            />
          </div>
        </div>

        {/* Carousel Dots */}
        <CarouselDots
          totalSlides={slides.length}
          currentSlide={currentSlide}
          onDotClick={goToSlide}
        />
      </div>
    </section>
  );
};

export default Hero;
