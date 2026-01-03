import React from "react";
import { useNavigate } from "react-router-dom";
import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import FooterMain from "../components/FooterMain";

const Error404 = () => {
  const navigate = useNavigate();

  return (
    <div className="font-bahn min-h-screen flex flex-col">
      
      {/* HEADER */}
      <div className="bg-[#78081C] text-white">
        <TopBar />
        <Navbar />

        <div className="max-w-7xl mx-auto px-6 pt-40 pb-20">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">
            Tax Services That Work for You
          </h1>
          <p className="opacity-90 max-w-2xl">
            We help businesses stay compliant, confident, and future-ready.
          </p>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-grow bg-white flex items-center justify-center p-20">
        <div className="text-center max-w-3xl">

          <h2 className="text-[140px] md:text-[180px] font-extrabold text-[#78081C] leading-none">
            404
          </h2>

          <p className="text-xl md:text-2xl font-semibold text-gray-700 mt-4">
            OOPS! The Page not Found
          </p>

          <p className="text-gray-500 mt-3 mb-8">
            The page you are looking for might have been removed, had its name
            changed, or is temporarily unavailable.
          </p>

          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-3 bg-[#78081C] text-white px-8 py-3 rounded-full font-semibold shadow hover:bg-red-900 transition"
          >
            Back To Home
          </button>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div className="bg-[#d91c3f] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Newsletter</h3>
            <p className="text-sm opacity-90">
              Signup our newsletter to get update information, insight or news
            </p>
          </div>

          <form className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Your Email"
              className="px-4 py-3 rounded-l-md w-full md:w-72 text-gray-800 outline-none"
            />
            <button
              type="submit"
              className="bg-[#78081C] px-6 py-3 rounded-r-md font-semibold hover:bg-red-900 transition"
            >
              Submit
            </button>
          </form>
        </div>
      </div>

      {/* FOOTER */}
      <FooterMain />
    </div>
  );
};

export default Error404;
