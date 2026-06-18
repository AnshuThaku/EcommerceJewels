import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const NavbarBottom = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  const categories = [
    { name: 'All Jewellery', href: '#' },
    { name: 'Gold', href: '#' },
    { name: 'Diamond', href: '#' },
    { name: 'Earrings', href: '#' },
    { name: 'Rings', href: '#' },
    { name: 'Daily Wear', href: '#' },
    { name: 'Gemstone', href: '#' },
    { name: 'Wedding', href: '#' },
    { name: 'Gifting', href: '#' },
  ];

  return (
    <div className="hidden lg:block bg-white border-b border-gray-200">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between gap-2 py-4">
          {/* Categories */}
          <div className="flex items-center gap-1">
            {categories.map((category) => (
              <a
                key={category.name}
                href={category.href}
                onMouseEnter={() => setHoveredCategory(category.name)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`
                  px-4 py-2 text-sm font-medium transition-all duration-200
                  hover:text-[#8B2332] hover:border-b-2 hover:border-[#8B2332]
                  ${
                    hoveredCategory === category.name
                      ? 'text-[#8B2332] border-b-2 border-[#8B2332]'
                      : 'text-gray-800'
                  }
                `}
              >
                {category.name}
              </a>
            ))}
          </div>

          {/* More Button */}
          <button
            className="
              flex items-center gap-1 px-4 py-2 text-sm font-medium
              text-gray-800 hover:text-[#8B2332] transition-colors
              hover:border-b-2 hover:border-[#8B2332]
            "
          >
            More
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavbarBottom;