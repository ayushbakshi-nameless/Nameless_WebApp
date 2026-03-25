"use client";

import React, { useState } from 'react';

const ProjectsSection = () => {
  const projects = [
    {
      title: "Neon Silence",
      category: "Cinematography / Film",
      image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80",
      size: "col-span-12 md:col-span-8",
      meta: "F 1.4 | 1/48 | ISO 200"
    },
    {
      title: "Audio Genesis",
      category: "Sound Design / Identity",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80",
      size: "col-span-12 md:col-span-4",
      meta: "48kHz | 24-BIT | STEREO"
    },
    {
      title: "Vivid Fragments",
      category: "Photography",
      image: "https://images.unsplash.com/photo-1551316679-9c6ae9dec224?auto=format&fit=crop&q=80",
      size: "col-span-12 md:col-span-4",
      meta: "35MM | KODAK 400"
    },
    {
      title: "The Collective",
      category: "Branding / Strategy",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80",
      size: "col-span-12 md:col-span-8",
      meta: "VECTOR | 4:5 | CMYK"
    }
  ];

  return (
    <section className="bg-[#050505] pb-40 px-6 md:px-12 overflow-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        .nm-project-card:hover .nm-letterbox { height: 40px; opacity: 1; }
        .nm-project-card:hover .nm-project-image { transform: scale(1.05); filter: brightness(0.6) saturate(1.2); }
        .nm-project-card:hover .nm-project-meta { opacity: 1; transform: translateY(0); }
        
        @keyframes glitch-text {
          0% { transform: translate(0); }
          20% { transform: translate(-2px, 2px); }
          40% { transform: translate(-2px, -2px); }
          60% { transform: translate(2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0); }
        }
        .nm-project-card:hover .nm-project-title { 
          animation: glitch-text 0.3s infinite linear;
          color: #988FFC;
          text-shadow: 2px 0 #ff00c1, -2px 0 #00fff9;
        }
      `}} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-24 flex items-end justify-between border-b border-gray-900 pb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.5em] text-[#988FFC] mb-4 block font-bold">
              [ 03 // PORTFOLIO ]
            </span>
            <h2 className="text-5xl md:text-6xl font-black font-['Montserrat'] uppercase">
              Selected <span className="text-gray-600 italic font-light lowercase">Works</span>
            </h2>
          </div>
          <span className="font-mono text-[10px] text-gray-700 hidden md:block">VIEW_ALL_REELS.LOG</span>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-12 gap-10 md:gap-16">
          {projects.map((project, idx) => (
            <div 
              key={idx} 
              className={`${project.size} nm-project-card group relative cursor-crosshair`}
            >
              {/* Media Container */}
              <div className="relative aspect-[16/10] md:aspect-auto md:h-[550px] overflow-hidden bg-black">
                {/* Letterbox Overlays */}
                <div className="nm-letterbox absolute top-0 left-0 w-full h-0 bg-black z-20 transition-all duration-500 ease-out opacity-0" />
                <div className="nm-letterbox absolute bottom-0 left-0 w-full h-0 bg-black z-20 transition-all duration-500 ease-out opacity-0" />

                {/* Technical Meta (Overlay) */}
                <div className="nm-project-meta absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 opacity-0 transition-all duration-500 transform translate-y-4">
                  <div className="border border-[#988FFC]/40 px-6 py-3 backdrop-blur-md">
                    <span className="text-[10px] font-mono text-[#988FFC] tracking-[0.4em] whitespace-nowrap">
                      {project.meta}
                    </span>
                  </div>
                </div>

                <img 
                  src={project.image} 
                  alt={project.title}
                  className="nm-project-image w-full h-full object-cover transition-all duration-1000 ease-out opacity-40 grayscale group-hover:grayscale-0"
                />

                {/* Corner Accents */}
                <div className="absolute top-4 left-4 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-[8px] font-mono text-white/40">CAM_0{idx + 1}</span>
                </div>
              </div>

              {/* Text Info */}
              <div className="mt-8 flex justify-between items-start">
                <div>
                  <h4 className="nm-project-title text-3xl font-black font-['Montserrat'] uppercase tracking-tighter transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-gray-500 uppercase tracking-[0.3em] mt-2 font-['Raleway']">
                    {project.category}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-[10px] font-mono text-gray-800">2024</span>
                  <div className="h-px w-8 bg-gray-800 group-hover:w-12 group-hover:bg-[#988FFC] transition-all" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="mt-32 flex justify-center">
          <button className="group relative px-12 py-5 overflow-hidden border border-gray-900 transition-all">
            <span className="relative z-10 text-[10px] tracking-[0.5em] uppercase font-bold group-hover:text-black transition-colors">
              Explore Collective
            </span>
            <div className="absolute inset-0 bg-[#F7F4EA] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;