"use client";

import React, { useEffect, useRef, useState, CSSProperties } from "react";

// --- Types ---
interface Particle {
  left: string;
  top: string;
  duration: number;
  delay: number;
  size: number;
}

const DISCIPLINES = ["Film & Video", "Music & Audio", "Photography", "Branding"];

export default function HeroSection() {
  const [isEngaged, setIsEngaged] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [particles, setParticles] = useState<Particle[]>([]);
  const [barSpeeds, setBarSpeeds] = useState<number[]>([]);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 1. Generate particles on client only to prevent hydration mismatch
    const generatedParticles: Particle[] = Array.from({ length: 25 }).map(() => ({
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      duration: 2 + Math.random() * 3,
      delay: Math.random() * 2,
      size: Math.random() * 3,
    }));
    setParticles(generatedParticles);

    // 2. Generate audio bar speeds on client only
    const generatedSpeeds = Array.from({ length: 16 }).map(() => 0.2 + Math.random() * 0.4);
    setBarSpeeds(generatedSpeeds);

    // 3. Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className={`nm-hero-root ${isEngaged ? 'is-engaged' : ''}`}>
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&family=Raleway:wght@400;700&display=swap');

        @keyframes scanline { 0% { transform: translateY(-100%); } 100% { transform: translateY(100%); } }
        @keyframes glitch-loop {
          0% { clip-path: inset(20% 0 50% 0); transform: translate(-4px, 2px); }
          20% { clip-path: inset(60% 0 10% 0); transform: translate(4px, -2px); }
          40% { clip-path: inset(10% 0 80% 0); transform: translate(-2px, 2px); }
          100% { clip-path: inset(40% 0 40% 0); transform: translate(2px, -2px); }
        }
        @keyframes wave-vibrate { 
          0%, 100% { transform: scaleY(1); } 
          50% { transform: scaleY(3.5); } 
        }

        .nm-hero-root {
          position: relative; width: 100vw; height: 100vh;
          background: #050505; color: #F7F4EA;
          overflow: hidden; display: flex; align-items: center; justify-content: center;
          font-family: 'Raleway', sans-serif;
        }

        .nm-spotlight {
          position: fixed; width: 600px; height: 600px;
          background: radial-gradient(circle, rgba(152,143,252,0.07) 0%, transparent 70%);
          pointer-events: none; z-index: 1; top: 0; left: 0;
        }

        .nm-title {
          font-family: 'Montserrat', sans-serif;
          font-size: clamp(3.5rem, 12vw, 9rem);
          font-weight: 900; line-height: 0.8;
          text-transform: uppercase; letter-spacing: -0.05em;
          margin-bottom: 2rem; position: relative;
        }

        .nm-glitch-span { color: #988FFC; position: relative; display: inline-block; }
        
        .is-engaged .nm-glitch-span::before,
        .is-engaged .nm-glitch-span::after {
          content: 'NAMELESS'; position: absolute; top: 0; left: 0; width: 100%; height: 100%;
          background: #050505; pointer-events: none; opacity: 0.8;
        }
        .is-engaged .nm-glitch-span::before { left: 4px; text-shadow: -3px 0 #ff00c1; animation: glitch-loop 0.4s infinite linear; }
        .is-engaged .nm-glitch-span::after { left: -4px; text-shadow: 3px 0 #00fff9; animation: glitch-loop 0.3s infinite linear reverse; }

        .nm-bar { width: 4px; background: #988FFC; border-radius: 2px; transition: 0.2s; }
        .is-engaged .nm-bar { animation: wave-vibrate var(--speed) infinite ease-in-out; background: #F7F4EA; box-shadow: 0 0 10px #988FFC; }

        .nm-btn {
          background: #988FFC; color: #050505; border: none;
          padding: 18px 50px; font-weight: 900; font-size: 12px;
          letter-spacing: 0.5em; text-transform: uppercase;
          cursor: pointer; transition: 0.4s;
        }
        .nm-btn:hover { background: #fff; box-shadow: 0 0 30px rgba(152,143,252,0.4); transform: translateY(-5px); }
      `}} />

      <div ref={spotlightRef} className="nm-spotlight" />

      {/* --- Viewfinder UI --- */}
      <div style={{ position: 'absolute', inset: '30px', border: '1px solid rgba(152,143,252,0.1)', pointerEvents: 'none', zIndex: 50 }}>
        <div style={{ position: 'absolute', top: 20, left: 20, fontSize: 10, letterSpacing: 5, color: '#988FFC' }}>
          {isEngaged ? 'SENSOR_ACTIVE' : 'STANDBY'}
        </div>
        <div style={{ position: 'absolute', bottom: 20, right: 20, fontSize: 10, letterSpacing: 2 }}>
          ISO 800 | 24 FPS | 4K
        </div>
      </div>

      {/* --- Parallax Background Layer --- */}
      <div 
        style={{
          position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none',
          opacity: isEngaged ? 0.5 : 0.1, transition: 'opacity 0.5s ease',
          transform: `translate3d(${mousePos.x / -50}px, ${mousePos.y / -50}px, 0)`
        }}
      >
        {particles.map((p, i) => (
          <div key={i} style={{
            position: 'absolute', left: p.left, top: p.top, width: p.size, height: p.size,
            background: '#988FFC', borderRadius: '50%'
          }} />
        ))}
      </div>

      {/* --- Main Content Area --- */}
      <div 
        className="nm-content" 
        style={{ zIndex: 20, textAlign: 'center' }}
        onMouseEnter={() => setIsEngaged(true)}
        onMouseLeave={() => setIsEngaged(false)}
      >
        <p style={{ fontSize: 11, letterSpacing: 10, color: 'rgba(152,143,252,0.6)', marginBottom: 20, textTransform: 'uppercase', fontWeight: 700 }}>
          Surrey, BC // Creative Studio
        </p>

        <h1 className="nm-title">
          WE ARE<br />
          <span className="nm-glitch-span">NAMELESS</span><br />
          MEDIA.
        </h1>

        <p style={{ maxWidth: 500, margin: '0 auto 50px', color: 'rgba(247,244,234,0.5)', fontSize: 15, lineHeight: 1.8 }}>
          We craft stories through film, sound, and identity for brands that refuse to go unnoticed.
        </p>

        <button className="nm-btn">View Our Work</button>

        {/* --- Fixed Audio Pulse bars --- */}
        <div style={{ display: 'flex', gap: 8, height: 60, justifyContent: 'center', alignItems: 'center', marginTop: 50 }}>
          {barSpeeds.map((speed, i) => (
            <div 
              key={i} 
              className="nm-bar" 
              style={{ 
                '--speed': `${speed}s`,
                height: isEngaged ? '15px' : '3px' 
              } as CSSProperties} 
            />
          ))}
        </div>
      </div>

      {/* --- Vertical Side Disciplines --- */}
      <div style={{
        position: 'absolute', right: 40, top: '50%', transform: 'translateY(-50%)',
        display: 'flex', flexDirection: 'column', gap: 40, opacity: 0.15,
        fontSize: 9, letterSpacing: 6, textTransform: 'uppercase', writingMode: 'vertical-rl'
      }}>
        {DISCIPLINES.map(d => <span key={d}>{d}</span>)}
      </div>
    </div>
  );
}