import React from 'react';
import Logo from '../Photos/logo.png';
import { FaXTwitter } from 'react-icons/fa6';
import { FaLinkedin } from "react-icons/fa6";
import { FaFacebookSquare } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-footer py-6 border-2 border-green-600">
      <div className="container mx-auto flex justify-between items-center">

        {/* Left side: Logo + Hero.IO */}
        <div className="flex items-center gap-3">
          <img src={Logo} alt="logo" className="w-10 h-10 object-cover" />
          <h3 className="text-almost-white text-xl font-bold">Hero.IO</h3>
        </div>

        {/* Right side: Social Links + Icons */}
        <div className="text-almost-white flex flex-col items-center gap-2">
          <h2 className="text-lg font-semibold">Social Links</h2>
          <div className="flex gap-4 mt-1">
            <a href="https://x.com" target="_blank" rel="noopener noreferrer">
              <FaXTwitter className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaLinkedin className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaFacebookSquare className="w-6 h-6 hover:text-primary transition-colors" />
            </a>
          </div>
        </div>

      </div>

      <div>
        <h5 className='text-almost-white text-center'>
            Copyright © 2025 - All right reserved
        </h5>
      </div>
    </footer>
  );
};

export default Footer;