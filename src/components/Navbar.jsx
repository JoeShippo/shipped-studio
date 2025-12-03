import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar({ bgColor = 'bg-custom-brown' }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`navbar ${bgColor} shadow-md px-6 lg:px-32 min-h-[100px] z-50`}>
      {/* Left: Logo */}
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold">
          <img
            src="../assets/images/logo.png"
            alt="Shipped Studio logo"
            className="object-contain max-h-[75px] w-auto"
          />
        </Link>
      </div>

      {/* Right: Desktop Nav */}
      <div className="hidden lg:flex">
        <ul className="menu menu-horizontal px-1 text-lg">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/web-development">Websites</Link></li>
          <li><Link to="/seo">SEO</Link></li>
          <li><Link to="/marketing">Marketing</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Get In Touch</Link></li>
        </ul>
      </div>

      {/* Mobile Nav Toggle Button */}
      <div className="lg:hidden">
        <button
          className="btn btn-square btn-ghost"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-[100px] left-0 w-full bg-white text-black shadow-md lg:hidden z-40">
          <ul className="menu menu-vertical p-4 text-lg">
            <li><Link to="/" onClick={() => setIsOpen(false)}>Home</Link></li>
            <li><Link to="/web-development" onClick={() => setIsOpen(false)}>Websites</Link></li>
            <li><Link to="/seo" onClick={() => setIsOpen(false)}>SEO</Link></li>
            <li><Link to="/marketing" onClick={() => setIsOpen(false)}>Marketing</Link></li>
            <li><Link to="/projects" onClick={() => setIsOpen(false)}>Projects</Link></li>
            <li><Link to="/contact" onClick={() => setIsOpen(false)}>Get In Touch</Link></li>
          </ul>
        </div>
      )}
    </div>
  );
}
