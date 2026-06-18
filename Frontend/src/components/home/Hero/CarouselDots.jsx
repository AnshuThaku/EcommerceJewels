const CarouselDots = ({ totalSlides, currentSlide, onDotClick }) => {
  return (
    <div className="flex justify-center items-center gap-2 mt-8">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          className={`
            transition-all duration-500
            rounded-full
            ${
              currentSlide === index
                ? 'w-8 h-2 bg-[#8B2332]'
                : 'w-2 h-2 bg-gray-400 hover:bg-gray-600'
            }
          `}
          aria-label={`Go to slide ${index + 1}`}
          aria-current={currentSlide === index ? 'true' : 'false'}
        />
      ))}
    </div>
  );
};

export default CarouselDots;
