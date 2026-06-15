'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const technologies = [
  {
    title: 'CONTROL DE TRACCIÓN',
    description: 'Sistema inteligente de gestión de tracción para máximo agarre',
    icon: '⚡',
  },
  {
    title: 'QUICK SHIFTER',
    description: 'Cambios de marcha sin interrupciones',
    icon: '⚙️',
  },
  {
    title: 'ABS AVANZADO',
    description: 'ABS sensible a las curvas para maniobras extremas',
    icon: '🛑',
  },
  {
    title: 'SUPERCHARGER',
    description: 'Avanzado sistema de inducción forzada',
    icon: '🌪️',
  },
  {
    title: 'ELECTRÓNICA',
    description: 'Sistemas de control digital de vanguardia',
    icon: '💻',
  },
  {
    title: 'INSTRUMENTACIÓN',
    description: 'Pantalla TFT a todo color con telemetría',
    icon: '📡',
  },
];

export default function Section8Technology() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stagger animation for cards
      gsap.fromTo(
        '.tech-card',
        { y: 40, opacity: 0 },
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
      id="technology"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-dark py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-md-display text-white-pure font-display font-extrabold mb-4">
            TECNOLOGÍA AVANZADA
          </h2>
          <p className="text-gray-400 font-body">Donde la innovación encuentra el rendimiento</p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: '#69BE28' }}
              className="tech-card group relative p-8 rounded-2xl bg-gradient-to-br from-black-pure to-black-dark border border-kawasaki-green/30 hover:border-kawasaki-green/80 transition-all duration-300 hover:shadow-xl hover:shadow-kawasaki-green/20 overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-br from-kawasaki-green to-transparent transition-opacity duration-300" />

              <div className="relative z-10">
                {/* Icon */}
                <div className="mb-4 text-4xl">{tech.icon}</div>

                {/* Title */}
                <h3 className="text-lg md:text-xl font-display font-bold text-white-pure mb-3 group-hover:text-kawasaki-green transition-colors">
                  {tech.title}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base text-gray-400 font-body leading-relaxed mb-4">
                  {tech.description}
                </p>


              </div>

              {/* Border glow effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none border border-kawasaki-green/50 shadow-inner shadow-kawasaki-green/10" />
            </motion.div>
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="border border-kawasaki-green/30 rounded-2xl p-8 hover:border-kawasaki-green/80 transition-all">
            <h4 className="text-kawasaki-green font-display font-bold text-lg mb-2">
              MONITOREO DE RENDIMIENTO
            </h4>
            <p className="text-gray-400 font-body">
              Telemetría en tiempo real y registro de datos para análisis en circuito.
            </p>
          </div>
          <div className="border border-kawasaki-green/30 rounded-2xl p-8 hover:border-kawasaki-green/80 transition-all">
            <h4 className="text-kawasaki-green font-display font-bold text-lg mb-2">
              PERSONALIZACIÓN
            </h4>
            <p className="text-gray-400 font-body">
              Ajusta mapeo de motor, niveles de control de tracción y suspensión.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
