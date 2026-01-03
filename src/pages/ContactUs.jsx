import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

import contactBanner from "../assets/contact1.jpeg";
import supportImg from "../assets/contact2.jpeg";
import TopBar from "../components/TopBar"
import Navbar from "../components/Navbar"
import FooterMain from "../components/FooterMain";

const ContactUs = () => {
  // -----------------------------
  // FORM STATE
  // -----------------------------
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // -----------------------------
  // INPUT HANDLER
  // -----------------------------
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // -----------------------------
  // SUBMIT HANDLER
  // -----------------------------
  const handleSubmit = async () => {
    setLoading(true);
    setStatusMessage("");

    try {
      const res = await fetch(
        "https://dar-backend-production.up.railway.app/api/contact/", // << UPDATE THIS
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      const result = await res.json();

      if (result.success) {
        setStatusMessage("Message sent successfully!");
        setFormData({
          name: "",
          company: "",
          phone: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        setStatusMessage("Something went wrong. Try again.");
      }
    } catch (error) {
      setStatusMessage("Server error. Please try again later.");
    }

    setLoading(false);
  };

  return (
    <div className="font-bahn">

      {/* =================== TOP BANNER =================== */}
      <div
        className="w-full h-80 md:h-92 bg-cover bg-center relative flex items-center"
        style={{ backgroundImage: `url(${contactBanner})` }}
      >
        <TopBar/>
        <Navbar/>
        <div className="absolute inset-0 bg-[#78081C]/85"></div>

        <div className="relative z-10 pl-6 md:pl-24 text-white mt-28">
          <h1 className="text-4xl md:text-5xl font-bold mb-1">Contact Us</h1>
          <p className="opacity-90 text-lg">Feel free to keep in touch</p>
        </div>
      </div>

      {/* =================== INFO CARDS =================== */}
      <div className="container mx-auto px-6 md:px-24 mt-10">
        <div className="bg-white shadow-lg border border-slate-200 rounded-xl p-8 grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Address */}
          <div className="flex items-start gap-3">
            <MapPin size={30} className="text-[#78081C]" />
            <div>
              <h4 className="font-bold text-lg">Address</h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                OFFICE NO. 203 AL MULLA BUILDING, ALMUTEENA P. O. BOX: 25256 DUBAI, UNITED ARAB EMIRATES
              </p>
            </div>
          </div>

          {/* Call */}
          <div className="flex items-start gap-3">
            <Phone size={30} className="text-[#78081C]" />
            <div>
              <h4 className="font-bold text-lg">Call Center</h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                TEL: +971-4-3964900 <br />
                FAX: +971-4-3965025
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start gap-3">
            <Mail size={30} className="text-[#78081C]" />
            <div>
              <h4 className="font-bold text-lg">Email</h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                INFO@DARALNUZUM.COM
              </p>
            </div>
          </div>

          {/* Office Hours */}
          <div className="flex items-start gap-3">
            <Clock size={30} className="text-[#78081C]" />
            <div>
              <h4 className="font-bold text-lg">Office Hour</h4>
              <p className="text-sm text-slate-700 leading-relaxed">
                MON - SAT <br /> 9AM - 6PM
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* =================== FORM + SUPPORT IMAGE =================== */}
      <div className="container mx-auto px-6 md:px-24 my-16 grid md:grid-cols-2 gap-12">

        {/* LEFT FORM */}
        <div>
          <h3 className="text-[#78081C] text-lg font-semibold mb-2">
            Send us a Message
          </h3>
          <h2 className="text-3xl font-bold mb-6">Let's Talk</h2>

          {/* FORM */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {/* Name */}
            <div className="flex flex-col">
              <label className="font-semibold text-sm mb-1">Name</label>
              <input
                name="name"
                className="border border-black p-3 rounded"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
            </div>

            {/* Company */}
            <div className="flex flex-col">
              <label className="font-semibold text-sm mb-1">Company Name</label>
              <input
                name="company"
                className="border border-black p-3 rounded"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company name"
              />
            </div>

            {/* Phone */}
            <div className="flex flex-col">
              <label className="font-semibold text-sm mb-1">Phone</label>
              <input
                name="phone"
                className="border border-black p-3 rounded"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone number"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col">
              <label className="font-semibold text-sm mb-1">Email</label>
              <input
                name="email"
                className="border border-black p-3 rounded"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col md:col-span-2">
              <label className="font-semibold text-sm mb-1">Subject</label>
              <input
                name="subject"
                className="border border-black p-3 rounded"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
              />
            </div>

          </div>

          {/* Message */}
          <div className="flex flex-col mt-4">
            <label className="font-semibold text-sm mb-1">Message</label>
            <textarea
              name="message"
              className="border border-black p-3 rounded w-full"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Write your message here..."
            ></textarea>
          </div>

          {/* STATUS MESSAGE */}
          {statusMessage && (
            <p className="mt-3 font-semibold text-green-600">
              {statusMessage}
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-[#78081C] text-white px-8 py-3 rounded mt-4 font-bold hover:bg-red-900 transition-all disabled:opacity-50"
          >
            {loading ? "Sending..." : "Submit"}
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src={supportImg}
            alt="Support agent"
            className="rounded-xl shadow-lg object-cover h-[600px] w-full"
          />
        </div>

      </div>

      {/* =================== MAP SECTION =================== */}
      <div className="container mx-auto px-6 md:px-24 pb-20">
        <iframe
          title="Dar Al Nuzum Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.790330972546!2d55.33009487538338!3d25.248846277662403!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f435e7cdc26ed%3A0x2c89eacdd5bdf4b8!2sDar%20Al%20Nuzum%20Auditing%20of%20Accounts!5e0!3m2!1sen!2sae!4v1700000000000"
          className="w-full h-96 rounded-xl border"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>

      <FooterMain/>

    </div>
  );
};

export default ContactUs;
