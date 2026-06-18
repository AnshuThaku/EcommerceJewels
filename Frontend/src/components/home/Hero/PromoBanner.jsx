const PromoBanner = ({ items, isTablet = false }) => {
  return (
    <div
      className={`
        w-full ${isTablet ? 'flex gap-4' : 'flex flex-col'}
        p-6 lg:p-4 h-full
      `}
    >
      {items.map((item, index) => (
        <div
          key={index}
          className={`
            relative overflow-hidden rounded-xl
            ${isTablet ? 'flex-1' : 'flex-1'}
            group cursor-pointer
          `}
        >
          {/* Background Image */}
          <div
            className="
              absolute inset-0 bg-cover bg-center
              transition-transform duration-700
              group-hover:scale-110
            "
            style={{
              backgroundImage: `url('${item.image}')`,
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 h-full flex items-end p-4">
            <div>
              <h3
                className="
                  text-white text-sm md:text-base
                  font-semibold tracking-wide
                  transition-colors duration-300
                  group-hover:text-[#FFD700]
                "
              >
                {item.label}
              </h3>
              <p className="text-white/70 text-xs mt-1">Explore Collection</p>
            </div>
          </div>

          {/* Hover Effect Border */}
          <div
            className="
              absolute inset-0 border-2 border-white/0
              group-hover:border-white/50
              transition-colors duration-300
              rounded-xl
            "
          />
        </div>
      ))}
    </div>
  );
};

export default PromoBanner;
