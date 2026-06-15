'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const aerodynamicFeatures = [
  {
    label: 'WINGLETS',
    description: 'Carbon fiber aerodynamic elements for stability',
    position: 'top-1/4 right-1/4',
  },
  {
    label: 'RAM AIR',
    description: 'Forced induction system channeling air to engine',
    position: 'top-2/3 left-1/3',
  },
  {
    label: 'ESCAPE',
    description: 'Titanium performance exhaust system',
    position: 'bottom-1/4 right-1/3',
  },
  {
    label: 'FIBRA DE CARBONO',
    description: 'Lightweight composite bodywork',
    position: 'bottom-1/3 left-1/4',
  },
  {
    label: 'CHASIS',
    description: 'Steel trellis frame for ultimate rigidity',
    position: 'top-1/2 left-1/6',
  },
];

export default function Section7Aerodynamics() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate technical lines
      gsap.fromTo(
        '.tech-line',
        { strokeDashoffset: 500, opacity: 0 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
          },
        }
      );

      // Animate labels
      gsap.fromTo(
        '.tech-label',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-pure py-20 md:py-32 flex items-center overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-md-display text-white-pure font-display font-extrabold mb-4">
            AERODINÁMICA
          </h2>
          <p className="text-gray-400 font-body">Precision engineering for peak performance</p>
        </motion.div>

        {/* Main illustration */}
        <div className="relative">
          {/* H2R Side Profile Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-kawasaki-green/10 to-black-dark border border-kawasaki-green/30 flex items-center justify-center relative"
          >
            {/* Motorcycle placeholder */}
            <div className="text-center">
              <svg
                className="w-64 h-32 text-kawasaki-green/20 mx-auto mb-4"
                fill="currentColor"
                viewBox="0 0 400 200"
              >
                <path d="M50 100 Q100 80 150 90 Q200 100 250 85 Q300 70 350 100" strokeWidth="20" stroke="#69BE28" fill="none" />
              </svg>
              <p className="text-kawasaki-green">H2R Side Profile</p>
            </div>

            {/* Technical overlays */}
            {aerodynamicFeatures.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`absolute ${feature.position} tech-label`}
              >
                <div className="flex items-center gap-3">
                  {/* Dot */}
                  <div className="w-3 h-3 bg-kawasaki-green rounded-full" />
                  {/* Line connector */}
                  <div className="w-8 h-px bg-kawasaki-green/50" />
                  {/* Label */}
                  <div className="bg-black-pure/80 border border-kawasaki-green/50 rounded px-3 py-2 whitespace-nowrap">
                    <p className="text-kawasaki-green font-display font-bold text-xs md:text-sm">
                      {feature.label}
                    </p>
                    <p className="text-gray-400 font-body text-xs hidden md:block">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Blueprint grid background */}
          <div className="absolute inset-0 opacity-5 pointer-events-none rounded-2xl">
            <div className="w-full h-full" style={{
              backgroundImage: 'linear-gradient(rgba(105, 190, 40, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(105, 190, 40, 0.1) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }} />
          </div>
        </div>

        {/* Detailed specs below */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {aerodynamicFeatures.map((feature, idx) => (
            <div
              key={idx}
              className="border border-kawasaki-green/30 rounded-lg p-6 hover:border-kawasaki-green/80 transition-all hover:shadow-lg hover:shadow-kawasaki-green/10"
            >
              <div className="w-8 h-8 bg-kawasaki-green/20 rounded-full mb-3 flex items-center justify-center">
                <div className="w-2 h-2 bg-kawasaki-green rounded-full" />
              </div>
              <p className="text-kawasaki-green font-display font-bold text-sm mb-2">{feature.label}</p>
              <p className="text-gray-400 font-body text-xs leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
