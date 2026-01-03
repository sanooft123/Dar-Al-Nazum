import React from "react";

import a1 from "../assets/associates/adcb.png";
import a2 from "../assets/associates/adib.png";
import a3 from "../assets/associates/almashraf.png";
import a4 from "../assets/associates/arabbank.png";
import a5 from "../assets/associates/cbi.png";
import a6 from "../assets/associates/commercialbankofdubai.png";
import a7 from "../assets/associates/dubaiislamicbank.png";
import a8 from "../assets/associates/emiratesislamicbank.png";
import a9 from "../assets/associates/emiratesnbd.png";
import a10 from "../assets/associates/nbq.png";
import a11 from "../assets/associates/rakbank.png";
import a12 from "../assets/associates/sharjahislamicbank.png";
import a13 from "../assets/associates/unitedarabbank.png";

import bg1 from "../assets/history_background.jpeg"



const associates = [
  a1, a2, a3, a4, a5,
  a6, a7, a8, a9, a10,a11,a12,a13
];


const HistoryAndClients = () => {
  return (
    <section className="w-full relative ">

      {/* ===== TOP IMAGE ===== */}
      <div className="relative w-full h-[380px] md:h-[460px] overflow-hidden bg-[#48494B]">
        <img
          src={bg1}
          className="w-full h-full object-cover"
        />
        {/* QUOTE */}
        <div className="absolute inset-0 flex items-center">
          <div className="px-6 md:px-28 max-w-xl">
            <p className="text-[#78081C] text-xl md:text-3xl font-bold leading-snug">
              “We have a system that increasingly taxes work<br />
              and subsidizes non work.”
            </p>
            <p className="text-[#78081C] font-bold mt-4 text-lg">
              – Mohammed Juma
            </p>
          </div>
        </div>

      </div>

      {/* ===== HISTORY CARD ===== */}
      {/* <div className="relative md:absolute md:right-28 md:top-20 bg-white rounded-3xl shadow-2xl p-6 md:p-10 max-w-lg mx-auto mt-6 md:mt-0 z-20">
        <span className="text-[#78081C] text-lg md:text-xl font-bold mb-4">Founder’s Legacy</span>
        <h2 className="text-[#78081C] text-3xl md:text-4xl font-bold mb-4">
          The Vision Behind <br />
          Dar Alnuzum
        </h2>

        <p className="text-[#78081C] leading-relaxed text-sm">
          <b>The late Mr. Mahmoud Juma Assad Saad</b>, founder of Dar Alnuzum, Mahmoud Juma & Partners — Public Accountants, established the firm in 1994. Through his visionary leadership, he transformed it into a respected and well-reputed audit and assurance provider in the UAE.

          Mr. Mahmoud began his professional career with Deloitte Touche (Saba & Co.), Where he rose to the position of Director before pursuing his own independent practice. His extensive expertise, foresight, and unwavering commitment to quality and ethics laid the foundation for everything Dar Alnuzum stands for today.

          His enduring legacy of integrity, dedication, and excellence continues to shape the firm’s identity and serves as the guiding principle behind our long-standing success.

        </p>
      </div> */}

      {/* ===== CLIENTS ===== */}
      <div className="bg-[#bfe3f6] pt-24 md:pt-32 pb-20 px-4 md:px-24 text-center">
        <h2 className="text-[#78081C] text-3xl md:text-5xl font-bold mb-4">
          Our Associates
        </h2>

        <p className="text-[#78081C] max-w-3xl mx-auto text-sm mb-12">
          Lorem ipsum Lorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsumLorem ipsum.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {associates.map((logo, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded-xl shadow-md 
                        w-32 h-14 md:w-40 md:h-16 
                        flex items-center justify-center
                        hover:grayscale-0 hover:shadow-xl transition"
            >
              <img
                src={logo}
                alt={`Associate ${i + 1}`}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default HistoryAndClients;
