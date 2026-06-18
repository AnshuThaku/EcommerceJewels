const HeroContent = ({ title, subtitle }) => {
  return (
    <div className="text-center text-white px-8 py-16 max-w-2xl mx-auto">
      {/* Brand Name */}
      <div className="mb-6 flex flex-col items-center">
        <span
          className="
            text-xs md:text-sm tracking-[8px] uppercase
            font-light text-white/90
            mb-2
          "
          style={{
            fontFamily: "'Cormorant Garamond', 'Georgia', serif",
          }}
        >
          Pranami Jewels
        </span>
        <div className="w-12 h-px bg-gradient-to-r from-transparent via-white to-transparent" />
      </div>

      {/* Subtitle */}
      <p
        className="
          text-xs md:text-sm tracking-widest uppercase
          font-light text-white/80
          mb-4 md:mb-6
        "
      >
        {subtitle}
      </p>

      {/* Main Headline */}
      <h1
        className="
          text-4xl md:text-6xl lg:text-7xl
          font-light tracking-tight
          text-white mb-8 md:mb-10
          leading-tight
        "
        style={{
          fontFamily: "'Cormorant Garamond', 'Georgia', serif",
        }}
      >
        {title}
      </h1>

      {/* Description */}
      <p
        className="
          text-sm md:text-base
          text-white/80 mb-8 md:mb-12
          max-w-lg mx-auto
          leading-relaxed
        "
      >
        Discover our curated collection of premium jewellery, crafted with precision and elegance.
      </p>

      {/* CTA Button */}
      <button
        className="
          inline-block
          px-8 md:px-12 py-3 md:py-4
          bg-gradient-to-r from-[#8B2332] to-[#A8374F]
          text-white
          text-sm md:text-base
          font-semibold
          tracking-widest
          uppercase
          rounded-none
          border-2 border-[#8B2332]
          transition-all duration-500
          hover:bg-transparent
          hover:text-white
          hover:shadow-lg
          hover:shadow-[#8B2332]/50
          active:scale-95
        "
      >
        Shop Now
      </button>
    </div>
  );
};

export default HeroContent;
