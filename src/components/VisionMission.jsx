import { Eye, Target } from "lucide-react";

const VisionMission = () => {
  return (
    <section className="relative bg-white py-10 md:py-18">
      <div className="container mx-auto px-6 md:px-24">

        <div className="text-center mb-16">
          <span className="text-[#78081C] font-bold uppercase tracking-widest text-sm">
            Our Purpose
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mt-3">
            Vision & Mission
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10 pb-10">

          {/* VISION */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition">
            <div className="w-14 h-14 rounded-full bg-[#78081C]/10 flex items-center justify-center mb-6">
              <Eye className="text-[#78081C]" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Our Vision
            </h3>
            <p className="text-slate-700 leading-relaxed">
              To be the most trusted independent audit firm in the UAE, recognized for our ethical excellence, professional integrity, and consistent quality of service.
            </p>
          </div>

          {/* MISSION */}
          <div className="bg-slate-50 rounded-3xl p-8 md:p-10 shadow-xl hover:shadow-2xl transition">
            <div className="w-14 h-14 rounded-full bg-[#78081C]/10 flex items-center justify-center mb-6">
              <Target className="text-[#78081C]" size={28} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Our Mission
            </h3>
            <p className="text-slate-700 leading-relaxed">
              To deliver independent and high-quality audit and assurance services that enhance transparency,  promote accountability, and uphold the public interest in alignment with international standards.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VisionMission;
