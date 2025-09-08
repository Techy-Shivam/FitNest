import { assets } from "../assets/assets";
import { FaFacebook, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import logo from '../assets/logo.jpeg'
const Footer = () => {
  return (
    <div className="mt-28 text-[#d9d9d9] bg-[#323232] flex flex-col items-center gap-5 px-[4vw] py-8 pt-10">
    
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-20">
    
        <div className="flex flex-col items-start gap-5 text-left md:col-span-2 lg:col-span-2">
          <img src={logo} alt="Logo" className="h-13" />
          <p className="leading-relaxed text-sm md:text-base text-gray-300">
            FitNest apparel is crafted for those who demand performance and style in every step. Whether you're pushing through intense workouts, powering through your day, or just kicking back, our clothing delivers breathable comfort, sleek durability, and bold design—built to match your energy and elevate your look.
          </p>
                <div className="flex gap-5 justify-center md:justify-start">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-blue-500 transition-colors duration-200"
            >
              <FaFacebook size={32} />
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-black transition-colors duration-200"
            >
              <FaXTwitter size={32} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-blue-600 transition-colors duration-200"
            >
              <FaLinkedin size={32} />
            </a>
          </div>
        </div>

        {/* Center Section */}
        <div className="flex flex-col items-start gap-5 text-left md:items-center md:text-center">
          <h2 className="text-white text-2xl md:text-xl font-semibold">
            COMPANY
          </h2>
          <ul className="space-y-2 text-base md:text-sm">
            <li className="cursor-pointer hover:text-white">Home</li>
            <li className="cursor-pointer hover:text-white">About Us</li>
            <li className="cursor-pointer hover:text-white">Privacy Policy</li>
            <li className="cursor-pointer hover:text-white">Contact Us</li>
          </ul>
        </div>

        {/* Right Section */}
        <div className="flex flex-col items-start gap-5 text-left md:items-center md:text-center">
          <h2 className="text-white text-2xl md:text-xl font-semibold">
            GET IN TOUCH
          </h2>
          <ul className="space-y-2 text-base md:text-sm">
            <li>+1-522-658-8950</li>
            <li>contact@fitnest.com</li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <hr className="w-full h-[2px] bg-gray-500 border-none my-5" />

      {/* Copyright */}
      <p className="text-center text-sm md:text-base">
        Copyright 2024 © FitNest.com - All Rights Reserved.
      </p>
    </div>
  );
};

export default Footer;
