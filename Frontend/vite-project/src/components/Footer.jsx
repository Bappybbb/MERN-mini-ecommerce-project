import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaPinterestP,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#0a0e1a] text-gray-300 py-12 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* 1. INFO SECTION */}
        <div className="flex flex-col space-y-4">
          <Link to="/">
            {/* Replace with your actual logo path */}
            <img src="/Ekart1.png" alt="EKART Logo" className="w-32" />
          </Link>
          <p className="text-sm leading-relaxed">
            Powering Your World with the Best in Electronics.
          </p>
          <div className="text-sm space-y-1">
            <p>123 Electronics St, Style City, NY 10001</p>
            <p>
              Email: <span className="text-white">support@zaptro.com</span>
            </p>
            <p>
              Phone: <span className="text-white">(123) 456-7890</span>
            </p>
          </div>
        </div>

        {/* 2. CUSTOMER SERVICE */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">
            Customer Service
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-pink-500 transition-colors cursor-pointer">
              Contact Us
            </li>
            <li className="hover:text-pink-500 transition-colors cursor-pointer">
              Shipping & Returns
            </li>
            <li className="hover:text-pink-500 transition-colors cursor-pointer">
              FAQs
            </li>
            <li className="hover:text-pink-500 transition-colors cursor-pointer">
              Order Tracking
            </li>
            <li className="hover:text-pink-500 transition-colors cursor-pointer">
              Size Guide
            </li>
          </ul>
        </div>

        {/* 3. FOLLOW US */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <FaFacebookF className="hover:text-blue-500 cursor-pointer transition-all" />
            <FaInstagram className="hover:text-pink-500 cursor-pointer transition-all" />
            <FaTwitter className="hover:text-sky-400 cursor-pointer transition-all" />
            <FaLinkedinIn className="hover:text-blue-700 cursor-pointer transition-all" />
            <FaPinterestP className="hover:text-red-600 cursor-pointer transition-all" />
          </div>
        </div>

        {/* 4. STAY IN THE LOOP (Newsletter) */}
        <div>
          <h3 className="text-white text-lg font-bold mb-2">
            Stay in the Loop
          </h3>
          <p className="text-sm mb-4">
            Subscribe to get special offers, free giveaways, and more
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Your email address"
              className="bg-transparent border border-gray-600 px-4 py-2 w-full focus:outline-none focus:border-pink-500 text-sm rounded-l-md"
            />
            <button
              type="submit"
              className="bg-gray-600  hover:bg-sky-600 text-white px-5 py-2 text-sm font-semibold rounded-r-md transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()}{" "}
          <span className="text-pink-500 font-medium">EKart</span>. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
