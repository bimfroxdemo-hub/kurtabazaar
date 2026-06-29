import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { FaInstagram, FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/logo.png"; // ya direct path use kar sakte ho
function Navbar() {

  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  const homeHero = location.pathname === "/" && !scrolled;

  return (

    <nav
      className={`
      fixed
      top-0
      left-0
      w-full
      z-50
      transition-all
      duration-500
      ${
        homeHero
          ? "bg-transparent text-white"
          : "bg-white shadow-md text-[#5b2c0c]"
      }
      `}
    >

      <div className="max-w-7xl mx-auto px-5 md:px-8 py-4 md:py-5 flex items-center justify-between">

        {/* LOGO */}

      <Link to="/" className="flex flex-col items-center">

  <img
    src={logo}
    alt="Logo"
    className={`h-10 md:h-12 object-contain drop-shadow-md transition-all duration-300
      ${homeHero ? "brightness-110 contrast-110" : "brightness-90 contrast-125"}
    `}
  />

  <p
    className={`
      text-[9px] md:text-[10px]
      tracking-[4px]
      font-medium
      transition-colors duration-300
      ${homeHero ? "text-white" : "text-black"}
    `}
  >
    SITARAM TEXTILE
  </p>

</Link>
        {/* Desktop Menu */}

        <div className="hidden md:flex gap-9 font-medium">

          <Link to="/">Home</Link>

          <Link to="/collection">Collection</Link>

          <Link to="/wholesale">Wholesale</Link>

          <Link to="/about">About</Link>

          <Link to="/contact">Contact</Link>

        </div>

        {/* Desktop Instagram */}

        <a
          href="https://www.instagram.com/kurta_bazaar__/"
          target="_blank"
          rel="noreferrer"
          className={`
          hidden md:flex
          w-11
          h-11
          rounded-full
          items-center
          justify-center
          ${
            homeHero
              ? "border border-white text-white"
              : "bg-[#5b2c0c] text-white"
          }
          `}
        >
          <FaInstagram />
        </a>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}

      <div
        className={`
        md:hidden
        overflow-hidden
        transition-all
        duration-500
        ${
          menuOpen
            ? "max-h-[400px] py-6"
            : "max-h-0"
        }
        ${
          homeHero
            ? "bg-black/80 backdrop-blur-md"
            : "bg-white"
        }
        `}
      >

        <div className="flex flex-col items-center gap-6 font-medium">

          <Link onClick={() => setMenuOpen(false)} to="/">
            Home
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/collection">
            Collection
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/wholesale">
            Wholesale
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/about">
            About
          </Link>

          <Link onClick={() => setMenuOpen(false)} to="/contact">
            Contact
          </Link>

          <a
            href="https://www.instagram.com/kurta_bazaar__/"
            target="_blank"
            rel="noreferrer"
            className={`
            w-11
            h-11
            rounded-full
            flex
            items-center
            justify-center
            ${
              homeHero
                ? "border border-white text-white"
                : "bg-[#5b2c0c] text-white"
            }
            `}
          >
            <FaInstagram />
          </a>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;