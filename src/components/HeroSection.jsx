'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Navbar from './Navbar';

export default function HeroSection() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.fromTo('.hero-bg-img', { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power2.out' }, 0)
        .fromTo('.hero-overlay', { opacity: 0 }, { opacity: 1, duration: 2, ease: 'power2.out' }, 0.2)
        .fromTo('.hero-kawa', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0.5)
        .fromTo('.hero-h2r', { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0.7)
        .fromTo('.hero-line', { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'power3.inOut' }, 0.9)
        .fromTo('.hero-subtitle', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 1.1)
        .fromTo('.hero-desc', { y: 15, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 1.3)
        .fromTo('.hero-stat', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out' }, 1.5);
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <>
      <style>{`
        .hero {
          position: relative;
          width: 100%;
          height: 100vh;
          overflow: hidden;
          background-color: transparent;
        }

        .hero-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right;
          z-index: 0;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            105deg,
            rgba(0,0,0,0.82) 0%,
            rgba(0,0,0,0.60) 40%,
            rgba(0,0,0,0.15) 65%,
            transparent 100%
          );
          z-index: 1;
        }

        .hero-main-block {
          position: absolute;
          top: 48%;
          transform: translateY(-50%);
          left: 10%;
          width: max-content;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-stats {
          position: absolute;
          bottom: 3%;
          left: 4%;
          z-index: 2;
          display: flex;
          gap: 40px;
          align-items: flex-end;
        }

        .hero-kawa {
          font-family: 'Black Ops One', sans-serif;
          font-size: clamp(4rem, 8vw, 8rem);
          color: #FFFFFF;
          text-shadow: 3px 3px 10px rgba(0,0,0,0.9);
          margin: 0;
          padding: 0;
          line-height: 1;
        }
        
        .hero-h2r {
          font-family: 'Black Ops One', sans-serif;
          font-size: clamp(8rem, 18vw, 16rem);
          background: linear-gradient(180deg, #ffffff 0%, #e0e0e0 20%, #a0a0a0 50%, #c8c8c8 75%, #ffffff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          filter: drop-shadow(0 0 12px rgba(57,255,20,0.45)) drop-shadow(0 0 30px rgba(57,255,20,0.2));
          line-height: 0.85;
          margin: 0;
          padding: 0;
        }

        .hero-line {
          width: 100%;
          height: 1px;
          background: linear-gradient(90deg, #39FF14 0%, rgba(57,255,20,0.4) 60%, transparent 100%);
          box-shadow: 0 0 6px #39FF14;
          margin: 8px 0 16px 0;
          opacity: 0.7;
        }
        
        .hero-subtitle {
          font-family: 'Black Ops One', sans-serif;
          font-weight: 400;
          font-size: clamp(1rem, 2.5vw, 1.5rem);
          color: #39FF14;
          letter-spacing: 0.15em;
          text-shadow: 0 0 10px #39FF14, 0 0 20px rgba(57,255,20,0.5);
          text-transform: uppercase;
          margin: 0;
          text-align: center;
        }
        
        .hero-desc {
          font-family: monospace;
          font-size: 0.85rem;
          color: rgba(255,255,255,0.75);
          border-left: 2px solid #39FF14;
          padding-left: 12px;
          margin: 20px 0;
          line-height: 1.6;
        }

        .stat-icon {
          color: #39FF14;
          filter: drop-shadow(0 0 6px #39FF14);
          width: 1.2rem;
          height: 1.2rem;
        }
        
        .stat-num {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 3rem;
          color: #ffffff;
          text-shadow: 0 0 15px rgba(255,255,255,0.3);
          line-height: 1;
        }

        .stat-num-small {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 1.8rem;
          letter-spacing: 0.05em;
          color: #ffffff;
          text-shadow: 0 0 15px rgba(255,255,255,0.3);
          line-height: 1;
        }
        
        .stat-desc {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 0.6rem;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.5);
          text-transform: uppercase;
        }
        
        .stat-divider {
          width: 1px;
          height: 40px;
          border-left: 1px solid rgba(57,255,20,0.3);
          margin: 0 10px;
          align-self: center;
        }
      `}</style>

      <section ref={containerRef} className="hero" id="inicio">
        <img src={`${import.meta.env.BASE_URL}pictures/kawasaky.png`} alt="Kawasaki Ninja H2R" className="hero-bg-img" />
        <div className="hero-overlay" />

        <Navbar />

        <div className="hero-main-block">
          <h1 className="hero-kawa">KAWASAKI</h1>
          <h2 className="hero-h2r">H2R</h2>
          <div className="hero-line" />
          <p className="hero-subtitle">LA MÁQUINA DEFINITIVA</p>
        </div>

        <div className="hero-stats">
          {/* 326 HP */}
          <div className="hero-stat flex flex-col items-start gap-1">
            <svg className="stat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
            </svg>
            <span className="stat-num">326</span>
            <span className="stat-desc">HP</span>
          </div>

          <div className="stat-divider hero-stat" />

          {/* 998 CC */}
          <div className="hero-stat flex flex-col items-start gap-1">
            <svg className="stat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5V18M15 7.5V18M3 16.811V8.69c0-.864.933-1.406 1.683-.977l7.108 4.061a1.125 1.125 0 010 1.954l-7.108 4.061A1.125 1.125 0 013 16.811z" />
            </svg>
            <span className="stat-num">998</span>
            <span className="stat-desc">CC</span>
          </div>

          <div className="stat-divider hero-stat" />

          {/* SUPERCHARGED / MAX POWER */}
          <div className="hero-stat flex flex-col items-start gap-1">
            <svg className="stat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="stat-num-small">SUPERCHARGED</span>
            <span className="stat-desc">MAX POWER</span>
          </div>

          <div className="stat-divider hero-stat" />

          {/* TRACK ONLY / MACHINE */}
          <div className="hero-stat flex flex-col items-start gap-1">
            <svg className="stat-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3v1.5M3 21v-6m0 0l2.77-.693a9 9 0 016.208.682l.108.054a9 9 0 006.086.71l3.114-.732a48.524 48.524 0 01-.005-10.499l-3.11.732a9 9 0 01-6.085-.711l-.108-.054a9 9 0 00-6.208-.682L3 4.5M3 15V4.5" />
            </svg>
            <span className="stat-num-small">TRACK ONLY</span>
            <span className="stat-desc">MACHINE</span>
          </div>
        </div>
      </section>
    </>
  );
}
