import React, { useState, useEffect } from "react";
import { Linkedin, Twitter, Facebook, X } from "lucide-react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import FooterMain from "../components/FooterMain";

const Team = () => {
  const [team, setTeam] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/team/")
      .then((res) => res.json())
      .then((data) => {
        setTeam(data.results || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="font-bahn">
      {/* ===== HERO ===== */}
      <div className="bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">Our Team</h1>
          <p className="opacity-90">
            Our strength lies in the depth of experience, technical expertise, and professional integrity of our people. Our team comprises qualified partners, managers, and associates with extensive experience across audit, assurance, taxation, financial advisory, and regulatory compliance in the UAE and the region. Our professionals combine strong academic backgrounds with internationally recognized professional qualifications and hands-on industry experience.
          </p>
        </div>
      </div>

      {/* ===== TEAM GRID ===== */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        {loading && <p>Loading team...</p>}

        {!loading && team.length === 0 && (
          <p>No team members found.</p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {team.map((member) => (
            <div
              key={member.id}
              onClick={() => setSelected(member)}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden cursor-pointer"
            >
              <div className="relative h-72 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition"></div>
              </div>

              <div className="p-5 text-center">
                <h3 className="text-lg font-bold text-red-900">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== MODAL ===== */}
      {selected && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full relative overflow-hidden">
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 text-gray-600 hover:text-red-900"
            >
              <X />
            </button>

            <div className="grid md:grid-cols-2">
              <img
                src={selected.img}
                alt={selected.name}
                className="w-full h-full object-cover"
              />

              <div className="p-8">
                <h2 className="text-2xl font-bold text-red-900 mb-1">
                  {selected.name}
                </h2>

                <p className="text-sm text-gray-500 mb-2">
                  {selected.role}
                </p>

                <p className="text-sm text-gray-500">
                  {selected.subrole1}
                </p>
                <p className="text-sm text-gray-500 mb-4">
                  {selected.subrole2}
                </p>

                <p className="text-gray-700 mb-6">
                  {selected.bio}
                </p>

                <div className="flex gap-4">
                  {selected.linkedin && (
                    <a href={selected.linkedin} target="_blank">
                      <Linkedin className="hover:text-red-900" />
                    </a>
                  )}
                  {selected.twitter && (
                    <a href={selected.twitter} target="_blank">
                      <Twitter className="hover:text-red-900" />
                    </a>
                  )}
                  {selected.facebook && (
                    <a href={selected.facebook} target="_blank">
                      <Facebook className="hover:text-red-900" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <FooterMain/>
    </div>
  );
};

export default Team;
