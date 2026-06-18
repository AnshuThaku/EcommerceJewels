import { useState } from 'react';
import {
  Search,
  Camera,
  Mic,
  Heart,
  User,
  ShoppingBag,
  Menu,
  X,
} from "lucide-react";

const NavbarTop = () => {
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="border-b border-gray-200 bg-white">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-5">
        {/* Desktop View */}
        <div className="hidden lg:flex items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex flex-col leading-none min-w-fit">
            <h1
              className="
                text-[#8B2332]
                text-4xl
                tracking-[6px]
                font-light
                hover:opacity-80
                transition-opacity
              "
              style={{
                fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              }}
            >
              PRANAMI
            </h1>

            <span
              className="
                text-[#8B2332]
                text-xs
                tracking-[8px]
                text-center
                mt-0.5
                font-light
              "
              style={{
                fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              }}
            >
              JEWELS
            </span>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl">
            <div
              className={`
                flex
                items-center
                border
                rounded-full
                px-6
                py-3.5
                transition-all
                duration-200
                ${
                  isSearchFocused
                    ? 'border-[#8B2332] shadow-lg'
                    : 'border-gray-300 hover:border-gray-400'
                }
              `}
            >
              <Search
                size={20}
                className="text-[#8B2332] flex-shrink-0"
              />

              <input
                type="text"
                placeholder="Search for jewellery..."
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                className="
                  ml-4
                  w-full
                  outline-none
                  text-sm
                  placeholder-gray-500
                  bg-transparent
                "
              />

              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-gray-200">
                <Camera
                  size={18}
                  className="text-[#8B2332] cursor-pointer hover:opacity-70 transition-opacity"
                />

                <Mic
                  size={18}
                  className="text-[#8B2332] cursor-pointer hover:opacity-70 transition-opacity"
                />
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-8 text-[#8B2332] min-w-fit">
            <button className="hover:opacity-70 transition-opacity p-2 hover:bg-gray-50 rounded-full">
              <Heart size={22} />
            </button>

            <button className="hover:opacity-70 transition-opacity p-2 hover:bg-gray-50 rounded-full">
              <User size={22} />
            </button>

            <button className="hover:opacity-70 transition-opacity p-2 hover:bg-gray-50 rounded-full relative">
              <ShoppingBag size={22} />
              <span className="absolute top-1 right-1 bg-[#8B2332] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden flex items-center justify-between">
          {/* Logo */}
          <div className="flex flex-col leading-none">
            <h1
              className="
                text-[#8B2332]
                text-2xl
                tracking-[4px]
                font-light
              "
              style={{
                fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              }}
            >
              PRANAMI
            </h1>

            <span
              className="
                text-[#8B2332]
                text-xs
                tracking-[6px]
                text-center
                mt-0.5
                font-light
              "
              style={{
                fontFamily: "'Cormorant Garamond', 'Georgia', serif",
              }}
            >
              JEWELS
            </span>
          </div>

          {/* Mobile Icons */}
          <div className="flex items-center gap-4 text-[#8B2332]">
            <button className="hover:opacity-70 transition-opacity p-1.5">
              <Search size={20} />
            </button>

            <button className="hover:opacity-70 transition-opacity p-1.5">
              <Heart size={20} />
            </button>

            <button className="hover:opacity-70 transition-opacity p-1.5 relative">
              <ShoppingBag size={20} />
              <span className="absolute top-0 right-0 bg-[#8B2332] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                0
              </span>
            </button>

            <button className="hover:opacity-70 transition-opacity p-1.5">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NavbarTop;