'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Section6Speed() {
  const containerRef = useRef(null);
  const speedRef = useRef(0);
  const [displaySpeed, setDisplaySpeed] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(speedRef, {
        current: 400,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 0.5,
          onUpdate: () => {
            setDisplaySpeed(Math.round(speedRef.current));
          },
        },
      });

      // Speedometer needle rotation
      gsap.to('.speedometer-needle', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 0.5,
        },
        rotation: 270,
        transformOrigin: 'center bottom',
      });

      // Fade title in
      gsap.fromTo(
        '.speed-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.speed-title',
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-dark py-20 md:py-32 flex items-center overflow-hidden"
    >
      {/* Background animations */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl transform translate-x-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="speed-title text-md-display text-white-pure font-display font-extrabold mb-6">
              EXPERIENCIA DE VELOCIDAD
            </h2>
            <p className="text-gray-400 font-body text-base md:text-lg leading-relaxed mb-8">
              The H2R doesn't just go fast—it redefines what speed means. With a top speed exceeding 300 km/h and acceleration that challenges physics, every moment on the H2R is an adrenaline rush.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-kawasaki-green font-display font-bold text-2xl">300+</p>
                <p className="text-gray-400 text-sm font-body">km/h Top Speed</p>
              </div>
              <div>
                <p className="text-kawasaki-green font-display font-bold text-2xl">2.5s</p>
                <p className="text-gray-400 text-sm font-body">0-200 km/h</p>
              </div>
            </div>
          </motion.div>

          {/* Speedometer */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            {/* Display Speed */}
            <div className="text-center mb-12">
              <motion.div
                className="text-7xl md:text-8xl font-display font-extrabold text-kawasaki-green tabular-nums"
                key={displaySpeed}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                {displaySpeed}
              </motion.div>
              <p className="text-gray-400 font-body mt-2">km/h</p>
            </div>

            {/* Speedometer Circle */}
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              {/* Outer ring */}
              <svg className="w-full h-full" viewBox="0 0 200 200">
                {/* Background circle */}
                <circle cx="100" cy="100" r="95" fill="none" stroke="#111111" strokeWidth="2" />

                {/* Speed marks */}
                {Array.from({ length: 41 }).map((_, i) => {
                  const angle = (i / 40) * 270 - 135;
                  const rad = (angle * Math.PI) / 180;
                  const x1 = 100 + 85 * Math.cos(rad);
                  const y1 = 100 + 85 * Math.sin(rad);
                  const x2 = 100 + 95 * Math.cos(rad);
                  const y2 = 100 + 95 * Math.sin(rad);
                  return (
                    <line
                      key={i}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={i % 10 === 0 ? '#69BE28' : '#333333'}
                      strokeWidth={i % 10 === 0 ? 2 : 1}
                    />
                  );
                })}

                {/* Speed numbers */}
                {Array.from({ length: 5 }).map((_, i) => {
                  const speed = i * 100;
                  const angle = ((speed / 400) * 270 - 135) * (Math.PI / 180);
                  const x = 100 + 70 * Math.cos(angle);
                  const y = 100 + 70 * Math.sin(angle);
                  return (
                    <text
                      key={speed}
                      x={x}
                      y={y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#69BE28"
                      fontSize="12"
                      fontFamily="var(--font-body)"
                      fontWeight="bold"
                    >
                      {speed}
                    </text>
                  );
                })}

                {/* Center circle */}
                <circle cx="100" cy="100" r="8" fill="#69BE28" />

                {/* Needle */}
                <line
                  className="speedometer-needle"
                  x1="100"
                  y1="100"
                  x2="100"
                  y2="30"
                  stroke="#69BE28"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ transformOrigin: '100px 100px' }}
                />
              </svg>

              {/* Motion blur effect (CSS) */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="w-full h-full rounded-full border-2 border-kawasaki-green/20 blur-sm" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
