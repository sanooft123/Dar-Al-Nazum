import React from "react";
import { X } from "lucide-react";

const ConsultationModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[2000] px-4">

        <div className="
            bg-white 
            w-full max-w-4xl 
            max-h-[85vh]               
            overflow-y-auto             
            rounded-xl 
            shadow-2xl 
            relative 
            p-8 md:p-12
        ">   
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-black"
        >
          <X size={26} />
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          
          {/* LEFT SIDE CONTENT */}
          <div className="text-center flex flex-col items-center justify-center">
            <img 
              src="../src/assets/logo.png" 
              alt="Logo"
              className="h-20 mb-6"
            />

            <h2 className="text-3xl font-bold text-slate-900">
              Want To Connect
            </h2>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">
              RIGHT NOW
            </h2>

            <p className="mt-3 text-slate-600 font-medium">
              Choose Your Preference
            </p>

            {/* BUTTON OPTIONS */}
            <div className="flex w-full mt-8 shadow-lg rounded-lg overflow-hidden">
              <button className="flex-1 bg-green-600 text-white py-3 font-bold flex items-center justify-center gap-2 hover:bg-green-700"
              onClick={() => window.open("https://wa.me/971501234567?text=Hello%2C%20I%20would%20like%20to%20book%20a%20free%20consultation.","_blank")} >
                <span>WhatsApp</span>
              </button>

              <button className="flex-1 bg-slate-900 text-white py-3 font-bold flex items-center justify-center gap-2 hover:bg-slate-800"
              onClick={() => (window.location.href = "tel:+918123456789")} >
                Phone
              </button>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div>
            <form className="space-y-4">
              <div>
                <label className="block font-bold text-sm mb-1">Name *</label>
                <input type="text" className="w-full border p-3 rounded-md" />
              </div>

              <div>
                <label className="block font-bold text-sm mb-1">Phone No *</label>
                <input type="text" className="w-full border p-3 rounded-md" />
              </div>

              <div>
                <label className="block font-bold text-sm mb-1">Email *</label>
                <input type="email" className="w-full border p-3 rounded-md" />
              </div>

              <div>
                <label className="block font-bold text-sm mb-1">
                  Service Required *
                </label>
                <select className="w-full border p-3 rounded-md">
                  <option>Individual Tax</option>
                  <option>Statutory Audit</option>
                  <option>Internal Audit</option>
                  <option>Forensic & Investigative Audit </option>
                  <option>Compliance Audit </option>
                  <option>Financial Advisory</option>
                  <option>Business Valuation </option>
                  <option>Feasibility Studies & Project Reports </option>
                  <option>Due Diligence</option>
                  <option>Business Restructuring & Recovery </option>
                  <option>Litigation Support & Expert witness Service</option>
                  <option>Corporate Tax</option>
                  <option>Vat Compliance & Advisory </option>
                  <option>Excise Tax</option>
                  <option>FTA representation </option>
                  <option>Tax Planning and Structuring </option>
                  <option>Economics Substance Regulations (ESR)</option>
                  <option>Transfer Pricing Support</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-sm mb-1">
                  Annual Turnover *
                </label>
                <select className="w-full border p-3 rounded-md">
                  <option>0–150K AED</option>
                  <option>150K–500K AED</option>
                  <option>500K–1M AED</option>
                  <option>1M+ AED</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-sm mb-1">Message *</label>
                <textarea className="w-full border p-3 rounded-md" rows="4"></textarea>
              </div>

              <button className="bg-slate-900 text-white px-6 py-3 rounded-md font-bold hover:bg-slate-800">
                Submit
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ConsultationModal;
