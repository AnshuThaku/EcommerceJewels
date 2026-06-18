import { useState, useEffect } from "react";
import NavbarTop from "./NavbarTop";
import NavbarBottom from "./NavbarBottom";

const Navbar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY]);

  return (
    <>
      {/* NavbarTop */}
      <div
        className={`
          fixed
          top-0
          left-0
          right-0
          z-50
          bg-white
          transition-transform
          duration-300
          ease-in-out
          ${isVisible ? "translate-y-0" : "-translate-y-full"}
        `}
      >
        <NavbarTop />
      </div>

      {/* NavbarTop Height */}
      <div className="h-[100px]" />

      {/* Normal NavbarBottom */}
      <NavbarBottom />
    </>
  );
};

export default Navbar;