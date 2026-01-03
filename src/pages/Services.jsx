import React from "react";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

// Service Images
import audit from "../assets/service1.jpeg";
import advisory from "../assets/service2.jpeg";
import tax from "../assets/service3.jpeg";
import accounting from "../assets/service4.jpeg";
import hr from "../assets/service5.jpeg";

// Partner Logos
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
import FooterMain from "../components/FooterMain";




const associates = [
  a1, a2, a3, a4, a5,
  a6, a7, a8, a9, a10,a11,a12,a13
];

// service data
const services = [
  {
    slug: "audit-assurance",
    title: "Audit & Assurance",
    image: audit,
  },
  {
    slug: "advisory",
    title: "Advisory",
    image: advisory,
  },
  {
    slug: "tax",
    title: "Tax",
    image: tax,
  },
  {
    slug: "accounting-book-keeping",
    title: "Accounting & Book Keeping",
    image: accounting,
  },
  {
    slug: "management-hr",
    title: "Management & HR Consultancy",
    image: hr,
  },
  {
    slug: "cfo",
    title: "CFO Services",
    image: hr,
  },
  {
    slug: "business-plans-reports",
    title: "Business Plans & Feasibility Reports",
    image: hr,
  },
];

const Services = () => {
  return (
    <div className="font-bahn">
      {/* HERO */}
      <div className="relative bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Our Services
          </h1>
          <p className="uppercase tracking-wider text-sm opacity-80 mb-2">
            We deliver high-quality audit solutions using global standards.
          </p>
        </div>
      </div>

      {/* SERVICES GRID */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.slug}
            className="relative rounded-xl overflow-hidden group shadow-lg"
          >
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
            />

            <div className="absolute inset-0 bg-[#78081C]/70 flex flex-col justify-end p-6">
              <h3 className="text-white text-xl font-bold mb-4">
                {service.title}
              </h3>

              <Link
                to={`/services/${service.slug}`}
                className="bg-white text-[#78081C] px-4 py-2 rounded-md w-fit font-semibold text-sm hover:bg-gray-100"
              >
                View Detail
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* ASSOCIATES */}
      <div className="max-w-7xl mx-auto px-6 pb-20 text-center">
        <h2 className="text-3xl font-bold text-[#78081C] mb-10">
          We Associate With
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 items-center opacity-90">
          {associates.map((logo, i) => (
            <img
              key={i}
              src={`${logo}`}
              alt={logo}
              className="mx-auto h-12 object-contain"
            />
          ))}
        </div>
      </div>

      <FooterMain/>

    </div>
  );
};

export default Services;
