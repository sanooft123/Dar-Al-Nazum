import React from "react";

const ServiceCard = ({ title, image }) => {
  return (
    <div className="relative rounded-xl overflow-hidden shadow-lg group">
      <img
        src={image}
        alt={title}
        className="w-full h-56 object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#78081C]/70 flex flex-col justify-between p-5">
        <h3 className="text-white text-lg font-semibold mb-3">
          {title}
        </h3>

        <button className="bg-white text-[#78081C] text-sm font-semibold px-4 py-2 rounded w-fit hover:bg-gray-100 transition">
          View Detail
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;
