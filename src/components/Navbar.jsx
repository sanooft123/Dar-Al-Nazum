import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isArabic, setIsArabic] = useState(false);


  /* ===== SCROLL DETECTION ===== */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const changeLanguage = (lang) => {
    const select = document.querySelector("select.goog-te-combo");
    if (!select) return;

    select.value = lang;
    select.dispatchEvent(new Event("change"));
  };


  const linkClasses = ({ isActive }) =>
    `text-lg font-bold transition ${
      isActive ? "text-red-900" : "text-slate-800"
    } hover:text-red-700`;

  const mobileLinkClasses = ({ isActive }) =>
    `py-2 font-bold rounded transition ${
      isActive ? "text-red-900 bg-red-50" : "text-slate-800"
    } hover:bg-red-50`;

  return (
    <nav
      className={`
        ${isScrolled ? "fixed top-4" : "absolute top-14"}
        left-0 w-full z-50 px-4 transition-all duration-500
      `}
    >
      <div className="container mx-auto">
        <div
          className="bg-white/95 backdrop-blur shadow-2xl rounded-full flex justify-between items-center max-w-7xl mx-auto py-2 px-6 transition-all duration-300"
        >
          {/* LOGO */}
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="logo"
              className={`object-contain transition-all duration-300 ${
                isScrolled ? "h-10" : "h-10"
              }`}
            />
          </div>

          {/* DESKTOP MENU */}
          <div className="hidden lg:flex items-center gap-8 font-bold">
            <NavLink to="/" className={linkClasses}>Home</NavLink>
            <NavLink to="/aboutus" className={linkClasses}>About Us</NavLink>
            <NavLink to="/services" className={linkClasses}>Services</NavLink>
            <NavLink to="/team" className={linkClasses}>Our Team</NavLink>
            <NavLink to="/blog" className={linkClasses}>Blog</NavLink>
            <NavLink to="/contactus" className={linkClasses}>Contact Us</NavLink>
            <button
              onClick={() => changeLanguage("ar")}
              className="border border-red-700 text-red-700 px-4 py-1 rounded-full font-bold hover:bg-red-50 transition"
            >
              العربية
          </button>
          </div>




          {/* MOBILE BUTTON */}
          <button
            className="lg:hidden text-red-900 p-2 rounded-full hover:bg-slate-100"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden mt-2 bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 max-w-7xl mx-auto">
            <div className="flex flex-col p-4 text-center space-y-4">
              <NavLink onClick={() => setIsOpen(false)} to="/" className={mobileLinkClasses}>Home</NavLink>
              <NavLink onClick={() => setIsOpen(false)} to="/aboutus" className={mobileLinkClasses}>About Us</NavLink>
              <NavLink onClick={() => setIsOpen(false)} to="/services" className={mobileLinkClasses}>Services</NavLink>
              <NavLink onClick={() => setIsOpen(false)} to="/team" className={mobileLinkClasses}>Our Team</NavLink>
              <NavLink onClick={() => setIsOpen(false)} to="/blog" className={mobileLinkClasses}>Blog</NavLink>
              <NavLink onClick={() => setIsOpen(false)} to="/contactus" className={mobileLinkClasses}>Contact Us</NavLink>
              <button
                onClick={() => {
                  changeLanguage("ar");
                  setIsOpen(false);
                }}
                className="py-2 font-bold text-red-900 bg-red-50 rounded"
              >
                العربية
              </button>

            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
