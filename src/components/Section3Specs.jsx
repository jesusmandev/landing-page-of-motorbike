'use client';

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const specs = [
  { value: 326, label: 'CV', description: 'Caballos de Fuerza' },
  { value: 998, label: 'cc', description: 'Cilindrada' },
  { value: 2.5, label: 's', description: 'Aceleración 0-100 km/h' },
  { value: 300, label: '+', description: 'Velocidad Máxima (km/h)' },
];

function CounterCard({ spec, inView }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const isDecimal = spec.value % 1 !== 0;

  useEffect(() => {
    if (!inView) return;

    const duration = 2.5;
    const totalFrames = duration * 60; // aprox 60fps
    const increment = spec.value / totalFrames;

    const interval = setInterval(() => {
      countRef.current += increment;
      if (countRef.current >= spec.value) {
        setCount(spec.value);
        clearInterval(interval);
      } else {
        setCount(countRef.current);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [inView, spec.value]);

  const displayCount = isDecimal ? count.toFixed(1) : Math.floor(count);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="group p-8 rounded-2xl bg-gradient-to-br from-black-pure to-black-dark border border-kawasaki-green/30 hover:border-kawasaki-green/80 transition-all duration-300 hover:shadow-lg hover:shadow-kawasaki-green/20"
    >
      <div className="mb-4 flex flex-wrap items-baseline gap-2 overflow-hidden">
        <span className="text-[clamp(2.5rem,5vw,3.75rem)] font-display font-extrabold text-kawasaki-green leading-none truncate max-w-full">
          {displayCount}
        </span>
        <span className="text-[clamp(1.25rem,2.5vw,1.875rem)] font-display font-bold text-white-pure">
          {spec.label}
        </span>
      </div>
      <p className="text-sm md:text-base text-gray-400 font-body">{spec.description}</p>
    </motion.div>
  );
}

export default function Section3() {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="especificaciones"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-pure py-20 md:py-32 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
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
          <h2 className="section2-title text-md-display text-white-pure font-display font-extrabold mb-6 tracking-tight">
            DISEÑADA SIN COMPROMISOS
          </h2>
          <p className="section2-text text-base md:text-lg text-gray-300 font-body leading-relaxed max-w-xl mx-auto">
            Cada componente de la Ninja H2R es un testimonio de ingeniería de precisión. Desde el motor sobrealimentado hasta la carrocería aerodinámica, nada se deja al azar. Este es el pináculo de la ingeniería en motocicletas.
          </p>
        </motion.div>

        {/* Specs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {specs.map((spec, idx) => (
            <CounterCard key={idx} spec={spec} inView={inView} />
          ))}
        </div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
        >
          <div>
            <p className="text-kawasaki-green font-display font-bold text-xl mb-2">SOBREALIMENTADA</p>
            <p className="text-gray-400 font-body text-sm">Sistema de inducción forzada único</p>
          </div>
          <div>
            <p className="text-kawasaki-green font-display font-bold text-xl mb-2">SÓLO PARA CIRCUITO</p>
            <p className="text-gray-400 font-body text-sm">No homologada para calle, rendimiento puro en pista</p>
          </div>
          <div>
            <p className="text-kawasaki-green font-display font-bold text-xl mb-2">EDICIÓN LIMITADA</p>
            <p className="text-gray-400 font-body text-sm">Exclusiva y muy codiciada</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
