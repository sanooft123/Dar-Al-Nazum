import founderImg from "../assets/mohammed_juma_background.jpeg"; // add photo here

const FounderLegacy = () => {
  return (
    <section className="relative bg-white py-20 md:py-28">
      <div className="container mx-auto px-6 md:px-24">
        <div className="grid md:grid-cols-2 gap-14 items-center">

        {/* IMAGE */}
        <div className="relative flex justify-center md:justify-start">
        <div className="w-full max-w-md rounded-3xl overflow-hidden">
            <img
            src={founderImg}
            alt="Mr. Mahmoud Juma Assad Saad"
            className="w-full h-full object-cover rounded-3xl hover:grayscale-0 transition duration-500"
            />
        </div>
        </div>



          {/* CONTENT */}
          <div>
            <span className="text-[#78081C] font-bold uppercase tracking-widest text-sm">
              Founder’s Legacy
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-3 mb-6 leading-tight">
              The Vision Behind <br className="hidden md:block" />
              Dar Alnuzum
            </h2>

            <p className="text-slate-700 leading-relaxed mb-5">
              <strong>The late Mr. Mahmoud Juma Assad Saad</strong>, founder of Dar Alnuzum, Mahmoud Juma & Partners — Public Accountants, established the firm in 1994. Through his visionary leadership, he transformed it into a respected and well-reputed audit and assurance provider in the UAE.
            </p>

            <p className="text-slate-700 leading-relaxed mb-5">
              Mr. Mahmoud began his professional career with <strong> Deloitte Touche (Saba & Co.)</strong>, Where he rose to the position of Director before pursuing his own independent practice. His extensive expertise, foresight, and unwavering commitment to quality and ethics laid the foundation for everything Dar Alnuzum stands for today.
            </p>

            <p className="text-slate-700 leading-relaxed">
                His enduring legacy of integrity, dedication, and excellence continues to shape the firm’s identity and serves as the   guiding principle behind our long-standing success.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FounderLegacy;
