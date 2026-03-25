"use client";

import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sysTime, setSysTime] = useState("00:00:00");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setSysTime(now.toTimeString().split(' ')[0]);
    }, 1000);
    
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navLinks = [
    { name: 'Work', href: '#work' },
    { name: 'Studio', href: '#studio' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'py-3' : 'py-6'}`}>
      {/* Global CSS for the Nav */}
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&family=Raleway:wght@500;700&display=swap');

        .nm-nav-link {
          position: relative;
          color: #FFFFFF; /* High contrast White */
          font-family: 'Raleway', sans-serif;
          font-weight: 700;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }

        .nm-nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: -4px;
          left: 0;
          background-color: #988FFC;
          transition: width 0.3s ease;
        }

        .nm-nav-link:hover { color: #988FFC; }
        .nm-nav-link:hover::after { width: 100%; }
      `}} />

      {/* Main Bar */}
      <div className={`max-w-[94%] mx-auto flex items-center justify-between px-8 py-4 transition-all duration-300 border border-white/10 ${scrolled ? 'bg-black/80 backdrop-blur-xl' : 'bg-transparent'}`}>
        
        {/* LOGO - Montserrat 900 */}
        <div className="flex items-center gap-6">
          <div className="font-['Montserrat'] font-black text-2xl tracking-tighter cursor-pointer text-white">
            N<span className="text-[#988FFC]">.</span>M
          </div>
          
          {/* Status - Increased visibility */}
          <div className="hidden lg:flex items-center gap-3 border-l border-white/20 pl-6">
            <div className="w-1.5 h-1.5 rounded-full bg-[#988FFC] animate-pulse" />
            <span className="font-mono text-[9px] text-white tracking-widest font-bold">
              SYS_LIVE // {sysTime}
            </span>
          </div>
        </div>

        {/* NAVIGATION - Bold & Spaced */}
        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href} className="nm-nav-link">
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* CALL TO ACTION */}
        <div className="flex items-center gap-6">
          <a 
            href="#contact" 
            className="group relative px-7 py-2.5 bg-[#988FFC] border border-[#988FFC] overflow-hidden transition-all"
          >
            <span className="relative z-10 font-['Raleway'] font-bold text-[10px] tracking-[0.2em] uppercase text-black">
              Start Project
            </span>
            {/* Hover Slide Effect */}
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </a>
        </div>
      </div>
    </nav>
  );
}