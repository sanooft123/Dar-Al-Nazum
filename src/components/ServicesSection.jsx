import React, { useRef, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { Link } from "react-router-dom"; 

// ⭐ LOCAL IMAGES
import service1 from "../assets/service1.jpeg";
import service2 from "../assets/service2.jpeg";
import service3 from "../assets/service3.jpeg";
import service4 from "../assets/service4.jpeg";
import service5 from "../assets/service5.jpeg";

// ⭐ UPDATED SERVICE CARD
const ServiceCard = ({ title, image , slug}) => (
  <div className="relative group overflow-hidden rounded-2xl h-64 shadow-lg cursor-pointer border border-slate-100 bg-white">
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
    />

    {/* Dark overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#8a1217] to-[#8a1217]/40 opacity-95 group-hover:opacity-100 transition-all"></div>

    {/* Content wrapper */}
    <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">

      {/* TOP: TITLE */}
      <h3 className="text-xl font-bold drop-shadow-md">
        {title}
      </h3>

      {/* BOTTOM: BUTTON LEFT & AUTO WIDTH */}
      <Link
        to={`/services/${slug}`}
        className="bg-white text-black px-3 py-1.5 rounded-md text-sm font-bold 
                   hover:bg-red-100 transition-colors shadow-md w-fit"
      >
        View Detail
      </Link>

    </div>
  </div>
);


const ServicesSection = () => {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);

  // ⭐ SERVICE LIST
  const services = [
    { title: "Audit & Assurance", image: service1 ,slug: "audit-assurance",},
    { title: "Advisory", image: service2,slug: "advisory", },
    { title: "Tax", image: service3 , slug: "tax",},
    { title: "Accounting & Book Keeping", image: service4 ,slug: "accounting-book-keeping"},
    { title: "Management & HR Consultancy", image: service5, slug: "management-hr" },
  ];

  // Duplicate for infinite rotation
  const infiniteList = [...services, ...services];

  // ⭐ AUTO INFINITE SCROLL
  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let frame;

    const autoScroll = () => {
      if (!isPaused) {
        slider.scrollLeft += 1.2;

        // Reset when reaching half length
        if (slider.scrollLeft >= slider.scrollWidth / 2) {
          slider.scrollLeft = 0;
        }
      }
      frame = requestAnimationFrame(autoScroll);
    };

    frame = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(frame);
  }, [isPaused]);

  // ⭐ MANUAL SCROLL BUTTONS
  const scrollManually = (dir) => {
    const slider = scrollRef.current;
    const cardWidth = slider.clientWidth / 3 + 24; // 3 cards + gap

    slider.scrollBy({
      left: dir === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });
  };

  return (
    <section className="p-6 md:p-16 lg:p-24 bg-white">
      <div className="container mx-auto px-4">

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            Our{" "}
              <span className="relative z-10 text-red-700">
                Services
              </span>
          </h2>

          <p className="text-slate-500 mt-4 max-w-2xl mx-auto">
            We deliver high-quality audit solutions using global standards.
          </p>
        </div>

        {/* Navigation Buttons */}
        <div className="relative w-full">
 

          {/* Left & Right Shades */}
          <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-white to-transparent z-10"></div>
          <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-white to-transparent z-10"></div>

          {/* Horizontal Scroll Cards */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-scroll scroll-smooth hide-scrollbar py-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {infiniteList.map((service, index) => (
              <div
                key={index}
                className="min-w-[90%] sm:min-w-[45%] lg:min-w-[30%]"
              >
                <ServiceCard title={service.title} image={service.image} slug={service.slug}/>
              </div>
            ))}
          </div>

          {/* Hide Scrollbar CSS */}
          <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
