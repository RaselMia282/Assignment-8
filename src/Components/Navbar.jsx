import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaGithub } from "react-icons/fa"; // GitHub icon
import Logo from '../Photos/logo.png'
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const gradientStyle = {
    background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  };

  return (
    <div className="w-full bg-white shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between py-5">

        {/* Left: Logo + Hamburger */}
        <div className="flex items-center gap-4">
          {/* Hamburger Menu for Mobile */}
          <div className="lg:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="btn btn-ghost">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Logo + App Name */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src={Logo}
              alt="Logo"
              className="w-8 h-8 object-cover"
            />
            <span className="text-xl font-bold" style={gradientStyle}>
              Hero App
            </span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex">
          <ul className="flex gap-6">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/installation"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
              >
                Installation
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/app"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
              >
                App
              </NavLink>
            </li>
          </ul>
        </div>

        {/* Right Button */}
        <div>
          <a
            href="https://github.com/your-github"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm flex items-center gap-2 text-white"
            style={{
              background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
            }}
          >
            <FaGithub /> Contribute
          </a>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="lg:hidden">
          <ul className="flex flex-col gap-2 bg-white shadow-md p-4">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
                onClick={() => setIsOpen(false)}
              >
                Home
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/installation"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
                onClick={() => setIsOpen(false)}
              >
                Installation
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/app"
                className={({ isActive }) => isActive ? "font-semibold" : "text-gray-700 hover:text-primary"}
                style={({ isActive }) => (isActive ? gradientStyle : {})}
                onClick={() => setIsOpen(false)}
              >
                App
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default Navbar;