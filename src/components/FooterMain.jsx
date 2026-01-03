import React from "react";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";

import footerLogo from "../assets/footerLogo.png"

const FooterMain = () => {
  return (
    <footer className="bg-[#78081C] text-white font-bahn">
      {/* ===== MAIN FOOTER CONTENT ===== */}
      <div className="container mx-auto px-6 md:px-28 py-16 grid md:grid-cols-4 gap-12 text-sm">

        {/* LOGO + INFO */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <img
              src={footerLogo}
              alt="Dar Al Nuzum Logo"
              className="w-25 h-20 object-contain rounded-md"
            />
          </div>

          <div className="space-y-4 text-gray-200">
            <p className="flex items-start gap-3">
              <MapPin size={18} className="text-red-400 mt-1" />
              Office No. 203, Al Mulla Building, Al Muteena, Deira, Dubai, UAE
            </p>

            <p className="flex items-center gap-3">
              <Phone size={18} className="text-red-400" />
              +971-4-3964900
            </p>

            <p className="flex items-center gap-3">
              <Mail size={18} className="text-red-400" />
              info@daralnuzum.com
            </p>
          </div>

          {/* SOCIAL LINKS */}
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              aria-label="Facebook"
              className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              aria-label="Twitter"
              className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"
            >
              <Twitter size={16} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="font-bold text-lg mb-6 pb-1 border-b-2 border-white inline-block">
            Quick Links
          </h4>
          <ul className="space-y-3 text-gray-200">
            {["About Us", "Services", "Cases", "Pricing", "Blog"].map(
              (item, i) => (
                <li
                  key={i}
                  className="transition-all duration-200 hover:text-white hover:pl-1 cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        {/* SERVICES */}
        <div>
          <h4 className="font-bold text-lg mb-6 pb-1 border-b-2 border-white inline-block">
            Services
          </h4>
          <ul className="space-y-3 text-gray-200">
            {[
              "Corporate Services",
              "Personal Services",
              "Legalization",
              "Mobile Notary",
              "Authentication",
            ].map((item, i) => (
              <li
                key={i}
                className="transition-all duration-200 hover:text-white hover:pl-1 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT */}
        <div>
          <h4 className="font-bold text-lg mb-6 pb-1 border-b-2 border-white inline-block">
            Support
          </h4>
          <ul className="space-y-3 text-gray-200">
            {["Help Center", "FAQ", "Contact Us"].map((item, i) => (
              <li
                key={i}
                className="transition-all duration-200 hover:text-white hover:pl-1 cursor-pointer"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ===== COPYRIGHT ===== */}
      <div className="container mx-auto px-6 md:px-10 py-6 border-t border-white/20 text-center text-xs text-gray-200 flex flex-col md:flex-row justify-between items-center">
        <p>
          © {new Date().getFullYear()} Dar Al Nuzum. All rights reserved.
        </p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white">
            Terms of Use
          </a>
          <a href="#" className="hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white">
            Cookie Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default FooterMain;
