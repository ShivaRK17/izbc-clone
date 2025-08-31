// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#f5f6f7] text-gray-800 container mx-auto">
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
        
        {/* Logo */}
        <div className="flex justify-center md:justify-start">
          <img
            src="https://izbc.org/public/assets/images/logo.png" // replace with your logo path
            alt="IZBC Logo"
            className="w-40"
          />
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-bold text-orange-700 mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="text-[#2768aa] hover:underline">Home</Link></li>
            <li><Link to="/services" className="text-[#2768aa] hover:underline">Our Services</Link></li>
            <li><Link to="/location" className="text-[#2768aa] hover:underline">Location</Link></li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-bold text-orange-700 mb-3">About Us</h3>
          <ul className="space-y-2">
            <li><Link to="/founders" className="text-[#2768aa] hover:underline">Founding Members</Link></li>
            <li><Link to="/past-presidents" className="text-[#2768aa] hover:underline">Previous Presidents/Secretaries</Link></li>
            <li><Link to="/overview" className="text-[#2768aa] hover:underline">Overview of the Organisation</Link></li>
            <li><Link to="/objectives" className="text-[#2768aa] hover:underline">Objectives</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-orange-700 mb-3">Contact</h3>
          <p className="mb-1 text-[#2768aa]">📞 Tel: +260-211-253159/60</p>
          <p className="mb-1 text-[#2768aa]">📠 Fax: +260-211-254118</p>
          <p className="mb-1 text-[#2768aa]">✉️ Email: info@izbc.org</p>
          <p className="text-[#2768aa]">⏰ Working: Monday - Friday (9AM - 6PM)</p>
        </div>
      </div>

      {/* Visitors */}
      {/* <div className="bg-gradient-to-r from-orange-600 to-green-700 text-white font-bold py-2 text-center shadow-md">
        Visitors: 21870
      </div> */}

      {/* Bottom Section */}
      <div className=" text-white py-6 text-center">
        <div className="flex justify-center space-x-4 mb-4">
          <a href="#" className="text-white text-xl"><FaFacebookF color="blue"/></a>
          <a href="#" className="text-white text-xl"><FaTwitter color="blue"/></a>
          <a href="#" className="text-white text-xl"><FaLinkedinIn color="blue"/></a>
          <a href="#" className="text-white text-xl"><FaYoutube color="blue"/></a>
        </div>
        </div>
        <div className="bg-[linear-gradient(55deg,_rgb(185,92,5),_rgb(21,104,21))] text-white font-semibold p-5">
        <p className="text-center">
          © India Zambia Business Council 2025. All Rights Reserved. <br />
          Designed & Developed By Ardhas Technology India Pvt. Ltd.
        </p>
      </div>
    </footer>
  );
}
