import { Phone, Mail, Twitter, Facebook, Instagram } from "lucide-react";

const TopBar = () => (
  <div className="absolute top-0 right-0 w-full z-50 pt-3 px-4">
    <div className="container mx-auto">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-end items-center">
        <div className="flex items-center gap-6 text-white text-xs md:text-sm font-bold">
          <div className="flex items-center gap-4 md:gap-6">
            <a href="tel:+97143964900" className="flex items-center gap-2 hover:text-red-200 transition-colors group">
              <Phone size={16} className="text-white" /> 
              <span>+971 4 396 4900</span>
            </a>
            <a href="mailto:info@daralnuzum.com" className="hidden md:flex items-center gap-2 hover:text-red-200 transition-colors">
              <Mail size={16} className="text-white" /> 
              <span>info@daralnuzum.com</span>
            </a>
          </div>

          <div className="w-px h-4 bg-white/30 mx-2"></div>

          <div className="flex gap-2">
            <a href="#" className="bg-white/20 text-white p-1 rounded hover:bg-white hover:text-red-900 transition"><Twitter size={14} /></a>
            <a href="#" className="bg-white/20 text-white p-1 rounded hover:bg-white hover:text-red-900 transition"><Facebook size={14} /></a>
            <a href="#" className="bg-white/20 text-white p-1 rounded hover:bg-white hover:text-red-900 transition"><Instagram size={14} /></a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default TopBar;
