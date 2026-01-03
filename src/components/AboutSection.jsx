import { useState } from "react";
import { Menu, X , Check } from "lucide-react";
import logo from "../assets/logo.png";


const AboutSection = () => (
  // z-index set to 10 to sit above Hero (z-0) but below Badge (z-50 in App)
  <section className="p-6 md:p-16 lg:p-24 bg-slate-50 relative overflow-visible z-10">
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-50">
        <div className="absolute -left-[10%] top-[10%] w-[50%] h-[50%] bg-red-50 rounded-full filter blur-3xl"></div>
    </div>

    <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
                <span className="text-red-600 font-bold text-sm uppercase tracking-widest mb-2 block">About Dar Alnuzum</span>
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                    Solution for your <span className="text-red-700 relative inline-block">
                        Finance & Consulting
                    </span>
                    &nbsp;Needs
                </h2>
                <p className="text-[#78081C] mb-8 leading-relaxed text-lg">
                    Established in 1994, Dar Alnuzum, Mahmoud Juma & Partners — Public Accountants is one of the UAE’s most respected independent audit and assurance firms. For over three decades, we have built a legacy of professional excellence rooted in integrity, independence, and unwavering ethical values.

                    Headquartered in Dubai, with a branch office in Abu Dhabi, we proudly serve a diverse portfolio of clients — ranging from government entities and financial institutions to large corporates and family-owned businesses.

                    Our reputation for trust and quality has positioned us as a preferred audit partner across multiple sectors of the UAE economy.                </p>
                                    
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                    <div className="flex items-start gap-3 group">
                        <div className="p-1 rounded-full bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                            <Check size={16} strokeWidth={3} />
                        </div>
                        <span className="font-bold text-slate-700 text-sm md:text-base">Professional Team</span>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-1 rounded-full bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                            <Check size={16} strokeWidth={3} />
                        </div>
                        <span className="font-bold text-slate-700 text-sm md:text-base">High Savings Potential</span>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-1 rounded-full bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                            <Check size={16} strokeWidth={3} />
                        </div>
                        <span className="font-bold text-slate-700 text-sm md:text-base">Customer Feedback</span>
                    </div>
                    <div className="flex items-start gap-3 group">
                        <div className="p-1 rounded-full bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white transition-colors">
                            <Check size={16} strokeWidth={3} />
                        </div>
                        <span className="font-bold text-slate-700 text-sm md:text-base">24/7 Support</span>
                    </div>
                </div>
            </div>
            
            <div className="relative p-6 pb-20">
                
                <div className="rounded-[20px] overflow-hidden shadow-2xl border-2 border-white relative">
                    <img 
                        src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                        alt="Office" 
                        className="w-full h-auto transform hover:scale-105 transition-transform duration-700" 
                    />
                    
                </div>
                <div className="absolute translate-y-[-50%] right-0 bg-white px-8 py-6 rounded-t-[10px] shadow-lg border-2 border-black/50">
                    <div className="text-4xl md:text-5xl font-bold text-red-800 text-center leading-none mb-1">25+</div>
                    <div className="text-xs md:text-sm font-bold text-slate-900 text-center uppercase tracking-wider">Years Experienced</div>
                </div>
            </div>
        </div>
    </div>
  </section>

);

export default AboutSection;