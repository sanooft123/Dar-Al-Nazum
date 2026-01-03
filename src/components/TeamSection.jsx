import React, { useRef, useEffect, useState } from "react";
import { Linkedin, Twitter, Facebook, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const TeamSection = ({
  bgColor = "#78081C",
  textColor = "white",
  accentColor = "#ffdddd",
}) => {
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const [isPaused, setIsPaused] = useState(false);
  const [selectedMember, setSelectedMember] = useState(null);
  const [team, setTeam] = useState([]); // ✅ must be array

  /* ===== FETCH TEAM FROM DJANGO ===== */
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/team/")
      .then((res) => res.json())
      .then((data) => {
        // ✅ FIX: use results
        setTeam(data.results || []);
      })
      .catch((err) => console.error("Failed to load team", err));
  }, []);

  const infiniteTeam =  team ;

  /* ===== AUTO SCROLL ===== */
  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider || infiniteTeam.length === 0) return;

    let frame;
    const animate = () => {
      if (!isPaused) {
        slider.scrollLeft += 1;
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }
      frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [isPaused, infiniteTeam.length]);

  return (
    <section
      className="p-6 md:p-16 lg:p-24 border-t relative"
      style={{ backgroundColor: bgColor, color: textColor }}
    >
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-6 gap-12">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-2">
            <span
              className="uppercase text-sm font-bold tracking-widest"
              style={{ color: accentColor }}
            >
              Our Team
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">
              Behind Dar Alnuzum
            </h2>

            <p
              className="text-sm leading-relaxed mb-8"
              style={{ color: accentColor }}
            >
              Our strength lies in the depth of experience, technical expertise, and professional integrity of our people. Our team comprises qualified partners, managers, and associates with extensive experience across audit, assurance, taxation, financial advisory, and regulatory compliance in the UAE and the region. Our professionals combine strong academic backgrounds with internationally recognized professional qualifications and hands-on industry experience.
            </p>

            <button
              onClick={() => navigate("/team")}
              className="bg-white text-[#78081C] px-6 py-3 rounded font-bold hover:bg-red-100 transition"
            >
              See More Our Team
            </button>
          </div>

          {/* SCROLLABLE TEAM */}
          <div className="lg:col-span-4 overflow-hidden relative">
            <div
              ref={scrollRef}
              className="flex gap-8 overflow-x-scroll hide-scrollbar py-6"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              {infiniteTeam.map((member, idx) => (
                <div
                  key={`${member.id}-${idx}`}
                  onClick={() => setSelectedMember(member)}
                  className="min-w-[85%] sm:min-w-[45%] lg:min-w-[30%] h-96 rounded-2xl overflow-hidden relative cursor-pointer group shadow-2xl"
                >
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition" />

                  <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                    <h3 className="text-lg font-bold">{member.name}</h3>
                    <p className="text-sm opacity-80">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full relative overflow-hidden">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-red-900"
            >
              <X size={22} />
            </button>

            <div className="grid md:grid-cols-2">
              <img
                src={selectedMember.img}
                alt={selectedMember.name}
                className="w-full h-full object-cover"
              />

              <div className="p-8">
                <h2 className="text-2xl font-bold text-red-900 mb-1">
                  {selectedMember.name}
                </h2>

                <p className="text-sm text-gray-500">{selectedMember.role}</p>
                <p className="text-sm text-gray-500">{selectedMember.subrole1}</p>
                <p className="text-sm text-gray-500 mb-4">
                  {selectedMember.subrole2}
                </p>

                <p className="text-gray-700 mb-6 leading-relaxed">
                  {selectedMember.bio}
                </p>

                <div className="flex gap-4">
                  {selectedMember.linkedin && (
                    <a href={selectedMember.linkedin} target="_blank">
                      <Linkedin />
                    </a>
                  )}
                  {selectedMember.twitter && (
                    <a href={selectedMember.twitter} target="_blank">
                      <Twitter />
                    </a>
                  )}
                  {selectedMember.facebook && (
                    <a href={selectedMember.facebook} target="_blank">
                      <Facebook />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { scrollbar-width: none; }
      `}</style>
    </section>
  );
};

export default TeamSection;
