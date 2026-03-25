"use client";

import React from 'react';

// --- Types ---
interface FooterLink {
  name: string;
  href: string;
}

interface NavGroup {
  title: string;
  links: FooterLink[];
}

export default function Footer() {
  // Use a hardcoded year or safe logic to avoid hydration flicker
  const currentYear = 2024;

  const footerLinks: NavGroup[] = [
    {
      title: "Navigation",
      links: [
        { name: "Selected Work", href: "#work" },
        { name: "Studio Story", href: "#studio" },
        { name: "Expertise", href: "#services" },
        { name: "Journal", href: "#" },
      ],
    },
    {
      title: "Socials",
      links: [
        { name: "Instagram", href: "#" },
        { name: "Vimeo", href: "#" },
        { name: "LinkedIn", href: "#" },
        { name: "Twitter / X", href: "#" },
      ],
    },
  ];

  const scrollToTop = (): void => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#050505] text-white pt-32 pb-12 px-6 md:px-12 border-t border-white/5 relative overflow-hidden font-sans">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&family=Raleway:wght@700&display=swap');

        .nm-footer-link {
          font-family: 'Raleway', sans-serif;
          font-weight: 700;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          letter-spacing: 0.15em;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-block;
          margin-bottom: 12px;
          text-decoration: none;
        }
        .nm-footer-link:hover {
          color: #988FFC;
          transform: translateX(10px);
        }
        .nm-big-logo {
          font-family: 'Montserrat', sans-serif;
          font-weight: 900;
          font-size: clamp(4rem, 18vw, 14rem);
          line-height: 0.7;
          letter-spacing: -0.06em;
          text-transform: uppercase;
          color: rgba(152, 147, 252, 0.03);
          pointer-events: none;
          user-select: none;
          margin-top: 40px;
        }
      `}} />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">
          
          <div className="md:col-span-6">
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#988FFC] mb-8 block font-bold">
              [ TERMINATE_SESSION ]
            </span>
            <h2 className="text-4xl md:text-7xl font-['Montserrat'] font-black uppercase leading-[0.9] mb-10">
              LETS BUILD <br />
              <span className="text-[#988FFC]">THE FUTURE.</span>
            </h2>
            <a 
              href="mailto:hello@nameless.media" 
              className="group inline-flex items-center text-xl md:text-2xl font-bold border-b-2 border-[#988FFC] pb-2 transition-all hover:gap-6"
            >
              <span>HELLO@NAMELESS.MEDIA</span>
              <span className="opacity-0 group-hover:opacity-100 transition-all">→</span>
            </a>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title} className="md:col-span-2">
              <h4 className="text-[9px] uppercase tracking-[0.4em] text-white/20 mb-10 font-bold border-l border-[#988FFC]/30 pl-4">
                {group.title}
              </h4>
              <ul className="flex flex-col p-0 list-none">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="nm-footer-link">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2 flex flex-col justify-between items-start md:items-end">
            <div className="text-left md:text-right">
              <h4 className="text-[9px] uppercase tracking-[0.4em] text-white/20 mb-6 font-bold">Base_Coord</h4>
              <p className="font-mono text-[10px] text-white/60 tracking-widest leading-loose">
                SURREY_BC // CAN <br /> 
                49.1913 N, 122.8490 W
              </p>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="group flex flex-col items-center md:items-end mt-12 md:mt-0 bg-transparent border-none cursor-pointer p-0"
            >
              <span className="text-[8px] tracking-[0.5em] uppercase text-white/20 group-hover:text-[#988FFC] transition-colors mb-3">
                RTZ_SIGNAL
              </span>
              <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-[#988FFC] group-hover:bg-[#988FFC]/5 transition-all">
                <span className="text-white group-hover:text-[#988FFC] transition-colors">↑</span>
              </div>
            </button>
          </div>
        </div>

        <div className="nm-big-logo">
          NAMELESS_
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 mt-16 border-t border-white/5 gap-8">
          <div className="flex flex-wrap gap-6 items-center justify-center md:justify-start">
            <span className="text-[9px] font-mono text-white/20 tracking-[0.3em] uppercase">
              © {currentYear} NAMELESS_MEDIA_STUDIO
            </span>
          </div>
          
          <div className="flex items-center gap-4 px-4 py-2 bg-white/[0.02] border border-white/5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-[#988FFC] animate-pulse shadow-[0_0_8px_#988FFC]" />
            <span className="text-[8px] font-mono text-white/50 tracking-[0.4em] uppercase">
              System_Stable // Ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}