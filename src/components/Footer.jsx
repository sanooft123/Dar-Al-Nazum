import React from "react";
import { MapPin, Phone, Mail, Facebook, Twitter, Linkedin } from "lucide-react";
import footerLogo from "../assets/footerLogo.png"
import { useNavigate } from "react-router-dom";

import footer_img from "../assets/footer.jpeg"; 

const Footer = () => {

  const navigate = useNavigate();

  return (
    <footer
      className="text-white bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${footer_img})`,
      }}
    >
      {/* GLOBAL OVERLAY */}
      <div className="absolute inset-0 bg-[#48494B]/70"></div>

      {/* ALL FOOTER CONTENT WRAPPED INSIDE OVERLAY */}
      <div className="relative z-10">

        {/* ===== TOP CTA SECTION ===== */}
        <div className="px-6 md:px-28 py-32 border-b border-white/20 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-white">
            Let a Dedicated Tax Experts Do <br /> Your Taxes For You. Get a Consultation
          </h2>

          <button 
          onClick={() => navigate("/contactus")}
          className="bg-white text-[#78081C] px-10 py-4 rounded font-bold hover:bg-[#78081C] hover:text-white transition-all shadow-xl">
            Contact Us
          </button>
        </div>

        {/* ===== NEWSLETTER ===== */}
        <div className="px-6 md:px-28 py-10 bg-[#2e2e2e] backdrop-blur-sm">
          <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="font-bold text-xl text-white">Newsletter</h3>
              <p className="text-gray-200 text-sm">
                Signup our newsletter to get update information, insight or news
              </p>
            </div>

            <div className="flex w-full md:w-auto gap-0 bg-white rounded overflow-hidden p-1">
              <input
                type="email"
                placeholder="Your Email"
                className="px-4 py-2 text-slate-900 outline-none w-full md:w-64"
              />
              <button className="bg-[#2e2e2e] text-white px-6 py-2 rounded font-bold hover:bg-[#78081C] transition-colors">
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* ===== MAIN FOOTER CONTENT ===== */}
        <div className="container mx-auto px-6 md:px-28 py-16 grid md:grid-cols-4 gap-12 text-sm">

          {/* LOGO + INFO */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img src={footerLogo} className="w-25 h-20 object-contain rounded-md" />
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

            <div className="flex gap-4 mt-6">
              <a className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"><Facebook size={16} /></a>
              <a className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"><Twitter size={16} /></a>
              <a className="w-8 h-8 bg-white/10 flex items-center justify-center rounded hover:bg-red-600 transition-colors"><Linkedin size={16} /></a>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="font-bold text-lg mb-6 pb-1 border-b-2 border-white inline-block">
              Quick Links
            </h4>
            <ul className="space-y-3 text-gray-200">
              {["About Us", "Services", "Cases", "Pricing", "Blog"].map((item, i) => (
                <li
                  key={i}
                  className="transition-all duration-200 hover:text-white hover:pl-1 hover:scale-[1.02] cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="font-bold text-lg mb-6 pb-1 border-b-2 border-white inline-block">
              Services
            </h4>
            <ul className="space-y-3 text-gray-200">
              {["Corporate Services", "Personal Services", "Legalization", "Mobile Notary", "Authentication"].map(
                (item, i) => (
                  <li
                    key={i}
                    className="transition-all duration-200 hover:text-white hover:pl-1 hover:scale-[1.02] cursor-pointer"
                  >
                    {item}
                  </li>
                )
              )}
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
                  className="transition-all duration-200 hover:text-white hover:pl-1 hover:scale-[1.02] cursor-pointer"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ===== COPYRIGHT ===== */}
        <div className="container mx-auto px-6 md:px-10 py-6 border-t border-white/20 text-center text-xs text-gray-200 flex flex-col md:flex-row justify-between items-center">
          <p>Copyright © 2025 Dar Al Nuzum. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a className="hover:text-white">Terms of Use</a>
            <a className="hover:text-white">Privacy Policy</a>
            <a className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;