import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from "react-router-dom";
import GetStarted from "./pages/AboutUs.jsx";
import { 
  Phone, 
  Mail, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Instagram,
  ArrowRight, 
  Check,
  Briefcase, 
  ShieldCheck, 
  BarChart3, 
  FileText,
  Menu,
  X,
  Users,
  DollarSign,
  ChevronRight,
  MapPin,
  Contact
} from 'lucide-react';
import logo from './assets/logo.png';
import hero1 from './assets/hero1.jpeg'
import hero2 from './assets/hero2.jpeg'
import hero3 from './assets/hero3.jpeg'
import hero4 from './assets/hero4.jpeg'
import hero5 from './assets/hero5.jpeg'
import TeamSection from './components/TeamSection.jsx';
import AboutSection from './components/AboutSection.jsx';
import TopBar from './components/TopBar.jsx';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ConsultationModal from './components/ConsultationModal.jsx';
import ServicesSection from './components/ServicesSection.jsx';
import ContactUs from './pages/ContactUs.jsx';
import Blog from './pages/Blog.jsx';
import BlogDetail from './pages/BlogDetail.jsx';
import Services from './pages/Services.jsx';
import ServiceDetail from './pages/ServiceDetail.jsx';
import Team from './pages/Team.jsx';
import Error404 from './pages/Error404.jsx';





// --- Utility Components ---

const SectionHeader = ({ title, subtitle, center = false, light = false }) => (
  <div className={`mb-12 ${center ? 'text-center' : ''}`}>
    {title && (
      <span className={`text-sm font-bold tracking-widest uppercase mb-2 block ${light ? 'text-red-200' : 'text-red-700'}`}>
        {title}
      </span>
    )}
    <h2 className={`text-3xl md:text-5xl font-bold leading-tight ${light ? 'text-white' : 'text-slate-900'}`}>
      {subtitle}
    </h2>
  </div>
);

// --- Main Sections ---

const Hero = ({ currentSlide, setCurrentSlide, slides, openModal }) => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[750px] bg-[radial-gradient(circle_at_5%_5%,#ffffff80,#78081C_30%)] flex items-center pt-24 md:pt-32 overflow-x-hidden overflow-y-visible z-0">
      
      {/* BACKGROUND SHAPES (UNCHANGED) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="hidden md:block absolute top-1/2 -right-[70%] transform -translate-y-1/2 translate-x-[20%] w-[100%] h-[170%] z-40">
          <div className="w-full h-full rounded-[50%] border-[3px] border-white shadow-2xl overflow-hidden relative bg-[#78081C]">
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>

        <div className="hidden md:block absolute top-1/2 -right-[60%] transform -translate-y-1/2 translate-x-[20%] w-[100%] h-[150%] rounded-[50%] border-[2px] border-white z-30"></div>

        <div className="hidden md:block absolute top-1/2 -right-[30%] transform -translate-y-1/2 translate-x-[20%] w-[110%] h-[130%] z-20">
          <div className="w-[70%] h-full rounded-[50%] border-[3px] border-white shadow-2xl overflow-hidden relative bg-slate-200">
            <img
              key={currentSlide}
              src={slides[currentSlide].image}
              alt="Hero Slide"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/10"></div>
          </div>
        </div>
      </div>

      {/* DOT NAVIGATION */}
      <div className="absolute left-6 md:left-12 p-1 top-1/2 transform -translate-y-1/2 z-30 flex flex-col gap-4">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-3 h-3 rounded-full border border-white/50 transition-all duration-300 ${
              currentSlide === idx
                ? "bg-white scale-125 ring-2 ring-white/30"
                : "bg-transparent hover:bg-white/30"
            }`}
          />
        ))}
      </div>

      {/* HERO CONTENT */}
      <div className="container mx-auto px-16 md:px-28 relative z-30 grid md:grid-cols-2 gap-12 items-center h-full">
        <div className="text-white space-y-8 md:py-20">

          {/* 🔥 LINE-BY-LINE ANIMATED TEXT */}
          <div key={currentSlide} className="space-y-2">
            {slides[currentSlide].lines.map((line, index) => (
              <h1
                key={index}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight opacity-0 animate-line"
                style={{ animationDelay: `${index * 0.7}s` }}
              >
                {line}
              </h1>
            ))}
          </div>

          {/* CTA BUTTONS */}
          <div className="flex flex-col md:flex-row gap-6 mt-10">
            <button
              onClick={() => navigate("/aboutus")}
              className="bg-white text-[#78081C] px-5 py-3 rounded font-bold text-lg shadow-xl hover:bg-red-50 transition-all transform hover:scale-105"
            >
              Get Started
            </button>

            <button
              onClick={openModal}
              className="bg-white text-[#78081C] px-5 py-3 rounded font-bold text-lg shadow-xl hover:bg-red-50 transition-all transform hover:scale-105"
            >
              Book Your Free Consultation
            </button>
          </div>

        </div>
      </div>

      {/* 🔥 ANIMATION STYLES */}
      <style>{`
        @keyframes lineFadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-line {
          animation: lineFadeUp 2s ease-out forwards;
        }
      `}</style>
    </div>
  );
};





const ContactFormSection = () => (
    <section className="p-6 md:p-16 lg:p-24 bg-slate-50">
        <div className="container mx-auto px-4">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="grid lg:grid-cols-2">
                    <div className="p-10 md:p-16 bg-white relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                                Needs Professional Audit & Assurance Service?<br/>
                                <span className="relative z-10 text-red-700">
                                  Contact Us.
                                </span>
                            </h2>
                            <p className="text-[#78081C] mb-6 leading-relaxed text-lg">
                                If you are facing the pressure of regulatory deadlines, investor scrutiny, or complex internal controls, you need more than just compliance—you need a strategic partner.
                            </p>
                            <p className="text-[#78081C] leading-relaxed">
                                We understand that a truly valuable audit goes beyond checking boxes; it provides the clarity and security needed to navigate uncertainty.
                            </p>
                        </div>
                        <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-red-50 rounded-full z-0"></div>
                    </div>
                    
                    <div className="p-10 md:p-16">
                        <form className="space-y-5">
                          <div className="grid md:grid-cols-2 gap-5">
                            <input 
                              type="text" 
                              placeholder="Your Name" 
                              className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                        focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                        outline-none transition-all" 
                            />

                            <input 
                              type="email" 
                              placeholder="Your Email" 
                              className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                        focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                        outline-none transition-all" 
                            />
                          </div>

                          <div className="grid md:grid-cols-2 gap-5">
                            <input 
                              type="text" 
                              placeholder="Phone Number" 
                              className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                        focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                        outline-none transition-all" 
                            />

                            <input 
                              type="date" 
                              className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                        focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                        outline-none text-slate-500 transition-all" 
                            />
                          </div>

                          <select 
                            className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                      focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                      outline-none text-slate-500 transition-all">
                            <option>Individual Tax</option>
                            <option>Statutory Audit</option>
                            <option>Internal Audit</option>
                            <option>Forensic & Investigative Audit </option>
                            <option>Compliance Audit </option>
                            <option>Financial Advisory</option>
                            <option>Business Valuation </option>
                            <option>Feasibility Studies & Project Reports </option>
                            <option>Due Diligence</option>
                            <option>Business Restructuring & Recovery </option>
                            <option>Litigation Support & Expert witness Service</option>
                            <option>Corporate Tax</option>
                            <option>Vat Compliance & Advisory </option>
                            <option>Excise Tax</option>
                            <option>FTA representation </option>
                            <option>Tax Planning and Structuring </option>
                            <option>Economics Substance Regulations (ESR)</option>
                            <option>Transfer Pricing Support</option>
                          </select>

                          <textarea 
                            placeholder="Additional Details" 
                            rows={4} 
                            className="w-full p-3.5 rounded bg-white border border-[#78081C] 
                                      focus:border-[#78081C] focus:ring-1 focus:ring-[#78081C] 
                                      outline-none transition-all"
                          ></textarea>

                          <button 
                            className="w-full bg-[#78081C] text-white font-bold py-4 rounded 
                                      hover:bg-red-800 transition-all shadow-lg transform active:scale-[0.99]">
                            Make Appointment
                          </button>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    </section>
);

const CaseStudiesSection = () => (
  <section className="bg-[#78081C] text-white px-6 md:px-16 lg:px-24 pt-12 md:pt-24 pb-40 md:pb-56 relative">
    
    {/* TOP CONTENT */}
    <div className="container mx-auto px-4 relative z-10">
      
      <div className="grid lg:grid-cols-3 gap-10 items-start mb-20 items-center">
        
        {/* LEFT */}
        <div>
          <span className="text-sm font-bold tracking-widest uppercase mb-3 block text-white/80">
            Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Let's See Our <br /> Latest Project
          </h2>
        </div>

        {/* MIDDLE */}
        <div className="border-l-4 border-white pl-8 flex items-center h-full justify-center">
          <p className="text-white/90 text-sm leading-loose font-medium">
            Lorem ipsum Lorem ipsumLorem ipsumLorem <br />
            Lorem ipsum Lorem ipsumLorem ipsumLorem <br />
            Lorem ipsum Lorem ipsumLorem ipsumLorem
          </p>
        </div>

        {/* RIGHT */}
        <div className="border-l-4 border-white pl-8 flex items-center justify-center h-full">
          <button className="bg-white text-[#78081C] px-8 py-3 rounded font-bold text-sm hover:bg-gray-100 transition-colors">
            Discover More
          </button>
        </div>
      </div>
    </div>

    {/* LIGHT GREY BACKGROUND */}
    <div className="absolute left-0 right-0 bottom-0 h-52 bg-[#E6E6E6] z-0"></div>

    {/* CARD SECTION - PULL DOWN */}
    <div className="container mx-auto px-4 md:px-10 relative z-20 translate-y-40 -mt-40">

      <div className="grid md:grid-cols-3 gap-8">

        {/* EMPTY FIRST COLUMN */}
        <div></div>

        {/* CARD 1 */}
        <div className="group">
          <div className="relative rounded-2xl overflow-hidden h-64 shadow-xl bg-white">
            
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
              className="w-full h-full object-cover"
            />

            {/* Button inside card bottom */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
              <button className="bg-[#78081C] text-white text-xs font-bold px-6 py-2 rounded shadow-lg hover:bg-red-900 transition uppercase tracking-wide">
                Discover More
              </button>
            </div>
          </div>
          <h3 className="text-center mt-4 text-lg font-bold text-[#78081C]">
            Purposive Tax Planning
          </h3>
        </div>

        {/* CARD 2 */}
        <div className="group">
          <div className="relative rounded-2xl overflow-hidden h-64 shadow-xl bg-white">
            
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80"
              className="w-full h-full object-cover"
            />

            {/* Button inside card bottom */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2">
              <button className="bg-[#78081C] text-white text-xs font-bold px-6 py-2 rounded shadow-lg hover:bg-red-900 transition uppercase tracking-wide">
                Discover More
              </button>
            </div>
          </div>
          <h3 className="text-center mt-4 text-lg font-bold text-[#78081C]">
            Purposive Tax Planning
          </h3>
        </div>

      </div>
    </div>
  </section>
);


const TestimonialSection = () => (
    <section className="p-6 md:p-16 lg:p-24 bg-white">
        <div className="container mx-auto px-4 text-center">
            <span className="text-red-600 font-bold text-sm uppercase tracking-widest mb-2 block">Testimonials</span>
            <h2 className="text-4xl font-bold text-slate-900 mb-16">What Our Clients Says</h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
                {[1, 2, 3].map((item) => (
                    <div key={item} className="p-8 bg-slate-50 rounded-2xl hover:shadow-lg transition-shadow border border-slate-100">
                        <div className="flex justify-center mb-6 text-red-500">
                             <span className="text-4xl font-serif">"</span>
                        </div>
                        <p className="text-slate-600 italic mb-6 text-lg leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore.</p>
                        <div className="flex flex-col items-center">
                            <div className="w-14 h-14 bg-slate-200 rounded-full mb-2 overflow-hidden">
                                <img src={`https://randomuser.me/api/portraits/women/${item + 40}.jpg`} className="w-full h-full object-cover" />
                            </div>
                            <h4 className="font-bold text-slate-900">Sarah Johnson</h4>
                            <span className="text-xs text-slate-500 uppercase font-bold">CEO, TechStart</span>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="flex justify-center gap-3 mt-4">
                <button className="w-3 h-3 rounded-full bg-red-900 transition-all hover:scale-125"></button>
                <button className="w-3 h-3 rounded-full bg-slate-300 hover:bg-red-400 transition-all"></button>
                <button className="w-3 h-3 rounded-full bg-slate-300 hover:bg-red-400 transition-all"></button>
            </div>
        </div>
    </section>
);


const slides = [
    {
      lines: ["Audit for Confidence", "Verify & Grow", "Financial Clarity", "Assurance for Success"],
      image: hero1,
      badgeTitle: "Audit &",
      badgeSubtitle: "Assurance"
    },
    {
      lines: ["Future Proofing", "Maximize Potential", "Expert Insight"],
      image: hero2,
      badgeTitle: "Advisory",
    },
    {
      lines: ["Experienced", "Well-mannered", "Competent"],
      image: hero3,
      badgeTitle: "Excellent",
      badgeSubtitle: "Tax Service"
    },
    {
      lines: ["Accurate Financials", "Stress-Free Bookkeeping", "Financial Management", "Records & Clarity"],
      image: hero4,
      badgeTitle: "Accounting &",
      badgeSubtitle: "Bookkeeping"
    },
    {
      lines: ["Performance Consulting", "Strategic Leadership", "Organizational Design"],
      image: hero5,
      badgeTitle: "Management &",
      badgeSubtitle: "HR Consultancy"
    }
  ];


// --- App Assembly ---

const App = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const [showModal, setShowModal] = useState(false);


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []); 

  return (
    <Routes>
      <Route path="/" element={
        <div className="font-sans text-slate-900 bg-white min-h-screen overflow-x-hidden">
          <TopBar />
          <Navbar />

          <div className="relative">
            <Hero currentSlide={currentSlide} setCurrentSlide={setCurrentSlide} slides={slides} openModal={() => setShowModal(true)} />

            <div className="absolute top-[680px] left-16 md:left-28 z-30">
              <div className="bg-[#8a1217] text-white p-8 rounded-2xl shadow-2xl animate-bounce-slow w-60">
                <h3 className="text-2xl font-bold leading-none mb-1">{slides[currentSlide].badgeTitle}</h3>
                <h3 className="text-2xl font-bold leading-none text-red-200">{slides[currentSlide].badgeSubtitle}</h3>
              </div>
            </div>

            <ConsultationModal 
              isOpen={showModal}
              onClose={() => setShowModal(false)}
            />


            <div className="relative z-20 mt-20 md:mt-52">
              <AboutSection />
            </div>
          </div>

          <ServicesSection />
          <ContactFormSection />
          <CaseStudiesSection />
          <TeamSection 
            bgColor="#78081C"
            textColor="white"
            accentColor="white"
            buttonBg="white"
            buttonText="#78081C"
            buttonHoverBg="black"
            buttonHoverText="white"
            nameHoverColor="#78081C"
            roleHoverColor="#78081C"
          />
          <TestimonialSection />
          <Footer />
        </div>
      } />

      {/* PAGE TO REDIRECT TO */}
      <Route path="/aboutus" element={<GetStarted />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/blog" element={<Blog />} /> 
      <Route path="/blog/:slug" element={<BlogDetail />} />
      <Route path='/services' element={<Services/>} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/team" element={<Team />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );

};

export default App;