import { useEffect, useState } from "react";

import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import AboutSection from "../components/AboutSection";
import HistoryAndClients from "../components/HistoryAndClients";
import TeamSection from "../components/TeamSection";
import WhoWeServe from "../components/WhoWeServe";
import Footer from "../components/Footer";
import FounderLegacy from "../components/FounderLegacy";
import VisionMission from "../components/VisionMission";

const AboutUs = () => {

  /* ================= CARD AUTO SWITCH LOGIC ================= */
  const [batchIndex, setBatchIndex] = useState(0);

  const cardContents = [
    { line1: "Audit &", line2: "Assurance" },
    { line1: "Advisory", line2: "" },
    { line1: "Excellent", line2: "Tax Service" },
    { line1: "Accounting &", line2: "Bookkeeping" },
    { line1: "Management &", line2: "HR Consultancy" },
    { line1: "Smart", line2: "Tax Planning" },
  ];

  const batchSize = 3;
  const totalBatches = Math.ceil(cardContents.length / batchSize);

  useEffect(() => {
    const interval = setInterval(() => {
      setBatchIndex((prev) => (prev + 1) % totalBatches);
    }, 4000); // ⏱ change every 4 seconds

    return () => clearInterval(interval);
  }, [totalBatches]);

  const visibleCards = cardContents.slice(
    batchIndex * batchSize,
    batchIndex * batchSize + batchSize
  );

  /* ========================================================== */

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#78081C]">

      {/* ===== RADIAL BACKGROUND ===== */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_2%,#ffffff10,#78081C_40%)]"></div>

      <TopBar />
      <Navbar />

      {/* ===== PAGE HEADER ===== */}
      <div className="pt-28 md:pt-40 text-center relative z-20 px-6">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 md:mb-6 leading-tight">
          Who Are We
        </h1>

        <p className="text-white/80 text-sm md:text-lg  mx-12 md:mx-24 leading-relaxed">
        Established in 1994, Dar Alnuzum, Mahmoud Juma & Partners — Public Accountants is one of the UAE’s most respected independent audit and assurance firms. For over three decades, we have built a legacy of professional excellence rooted in integrity, independence, and unwavering ethical values. Headquartered in Dubai, with a branch office in Abu Dhabi, we proudly serve a diverse portfolio of clients — ranging from government entities and financial institutions to large corporates and family-owned businesses. Our reputation for trust and quality has positioned us as a preferred audit partner across multiple sectors of the UAE economy.
        
        </p>
      </div>

      {/* ===== CARD SECTION ===== */}
      <div className="relative z-30 mt-24 md:-mt-32 px-4 md:px-4 translate-y-10 md:translate-y-60">
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-24 md:px-32">

          {visibleCards.map((card, i) => (
            <div
              key={`${batchIndex}-${i}`}
              className="bg-[#5b0b15] p-6 md:p-8 rounded-3xl px-6 text-center text-white animate-fadeIn"
            >
              <h2 className="text-xl md:text-xl font-bold leading-tight">
                {card.line1}
              </h2>
              <h2 className="text-xl md:text-xl font-bold mt-1 leading-tight">
                {card.line2}
              </h2>
            </div>
          ))}

        </div>
      </div>

      {/* ===== LIGHT BACKGROUND BEHIND CARDS (DESKTOP ONLY) ===== */}
      <div className="hidden md:block absolute bottom-0 left-0 right-0 h-64 bg-[#E6E6E6]"></div>

      {/* ===== ABOUT SECTION ===== */}
      <div className="relative z-20 mt-20 md:mt-52 bg-white">
        <AboutSection />
      </div>

      {/* ===== VISION & MISSION ===== */}
      <div className="relative z-20 bg-white">
        <VisionMission />
      </div>

      {/* ===== FOUNDER LEGACY ===== */}
      <div className="relative z-20 bg-white">
        <FounderLegacy />
      </div>

      {/* ===== HISTORY + CLIENTS ===== */}
      <div className="relative z-20 bg-white">
        <HistoryAndClients />
      </div>

      {/* ===== TEAM ===== */}
      <TeamSection 
        bgColor="#48494B"
        textColor="white"
        accentColor="white"
        buttonBg="white"
        buttonText="#78081C"
        buttonHoverBg="#78081C"
        buttonHoverText="white"
        nameHoverColor="#78081C"
        roleHoverColor="#78081C"
      />

      {/* ===== WHO WE SERVE ===== */}
      <div className="relative z-30 bg-white">
        <WhoWeServe />
      </div>

      <Footer />
    </div>
  );
};

export default AboutUs;
