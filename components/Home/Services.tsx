"use client";

import React, { CSSProperties } from 'react';

const ServicesSection = () => {
  const services = [
    { title: 'Film & Video', desc: 'Cinematic storytelling from pre-production to final grade.', code: 'FLM_01' },
    { title: 'Music & Audio', desc: 'Immersive soundscapes and professional audio engineering.', code: 'AUD_02' },
    { title: 'Photography', desc: 'Capturing the essence of your brand in a single frame.', code: 'PHO_03' },
    { title: 'Branding', desc: 'Crafting unique identities for brands that refuse to go unnoticed.', code: 'IDN_04' },
  ];

  return (
    <section className="bg-[#050505] text-[#F7F4EA] py-32 px-6 md:px-12 relative overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan-v {
          0% { top: 0%; }
          100% { top: 100%; }
        }
        .nm-service-card:hover .nm-corner-bl { bottom: 20px; left: 20px; opacity: 1; }
        .nm-service-card:hover .nm-corner-tr { top: 20px; right: 20px; opacity: 1; }
        
        .nm-service-number {
          font-family: 'Montserrat', sans-serif;
          -webkit-text-stroke: 1px rgba(152,143,252,0.3);
          color: transparent;
          transition: 0.5s ease;
        }
        .nm-service-card:hover .nm-service-number {
          color: #988FFC;
          -webkit-text-stroke: 1px #988FFC;
          transform: translateY(-10px);
        }
      `}} />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
          <div className="max-w-2xl">
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#988FFC] mb-4 block font-bold">
              [ 02 // EXPERTISE ]
            </span>
            <h3 className="text-5xl md:text-7xl font-black font-['Montserrat'] leading-[0.9] uppercase">
              Technical <br /> 
              <span className="text-[#988FFC]">Intuition.</span>
            </h3>
          </div>
          <p className="font-['Raleway'] text-gray-500 max-w-xs text-sm leading-relaxed mt-4">
            Blending surgical technical precision with raw creative instinct to build digital monuments.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-l border-t border-gray-900">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="nm-service-card group bg-[#050505] p-16 border-r border-b border-gray-900 relative overflow-hidden transition-all duration-700 cursor-none"
            >
              {/* Animated Scan Line on Hover */}
              <div className="absolute left-0 w-full h-[1px] bg-[#988FFC]/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-10" 
                   style={{ animation: 'scan-v 3s linear infinite' }} />

              {/* Viewfinder Corners (Technical Detail) */}
              <div className="nm-corner-tr absolute top-0 right-0 w-4 h-4 border-t border-r border-[#988FFC] opacity-0 transition-all duration-500" />
              <div className="nm-corner-bl absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#988FFC] opacity-0 transition-all duration-500" />
              
              <div className="relative z-20">
                <div className="flex justify-between items-start mb-12">
                   <span className="nm-service-number text-7xl font-black">0{index + 1}</span>
                   <span className="font-mono text-[10px] text-gray-700 group-hover:text-[#988FFC] transition-colors">
                     {service.code}
                   </span>
                </div>
                
                <h4 className="text-3xl font-bold mb-6 font-['Montserrat'] uppercase tracking-tight group-hover:translate-x-3 transition-transform duration-500">
                  {service.title}
                </h4>
                
                <p className="font-['Raleway'] text-gray-500 group-hover:text-[#F7F4EA] transition-colors duration-500 leading-relaxed max-w-sm">
                  {service.desc}
                </p>
                
                <div className="mt-12 flex items-center text-[10px] font-bold tracking-[0.3em] text-[#988FFC] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                  INITIATE PROJECT <span className="ml-4 h-[1px] w-8 bg-[#988FFC]" />
                </div>
              </div>

              {/* Background Depth Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#988FFC]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;