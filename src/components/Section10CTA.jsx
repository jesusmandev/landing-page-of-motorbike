'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Section10CTA() {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in title
      gsap.fromTo(
        '.cta-title',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
          },
        }
      );

      // Fade in button
      gsap.fromTo(
        '.cta-button',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top center',
          },
        }
      );

      // Background animation
      gsap.to('.cta-background', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
        opacity: 1,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleContact = () => {
    window.open('https://wa.me/573042962947', '_blank');
  };

  return (
    <section
      id="contacto"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-pure overflow-hidden flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('${import.meta.env.BASE_URL}pictures 2/h2r-dark-bg.png')` }}
    >
      {/* Background gradient overlay for text readability */}
      <div className="absolute inset-0">
        <div className="cta-background absolute inset-0 opacity-60 bg-black-pure backdrop-blur-[2px]">
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-5xl mx-auto">
        {/* Main title */}
        <motion.h2
          ref={textRef}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="cta-title text-5xl md:text-7xl lg:text-8xl font-display font-extrabold text-white-pure mb-8 tracking-tighter leading-tight drop-shadow-xl"
        >
          CONSTRUIDA PARA<br />
          <span className="text-kawasaki-green">DOMINAR</span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-gray-300 font-body text-base md:text-lg mb-12 max-w-2xl mx-auto drop-shadow-md"
        >
          La Kawasaki Ninja H2R no es solo una motocicleta. Es una obra maestra de la ingeniería, una celebración de la potencia y un testimonio de la precisión. Experimenta la máxima expresión del rendimiento.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="cta-button flex flex-col md:flex-row gap-4 md:gap-6 justify-center"
        >
          {/* Contact CTA */}
          <motion.button
            onClick={handleContact}
            whileHover={{ scale: 1.05, borderColor: '#69BE28' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 md:px-12 py-4 md:py-6 border-2 border-kawasaki-green text-kawasaki-green font-display font-extrabold text-lg md:text-xl tracking-widest hover:bg-kawasaki-green/10 transition-all duration-300 rounded-lg uppercase"
          >
            CONTÁCTANOS
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-24 grid grid-cols-3 gap-8 md:gap-16 text-center"
        >
          <div>
            <p className="text-kawasaki-green font-display font-extrabold text-3xl md:text-4xl">326</p>
            <p className="text-gray-400 font-body text-sm md:text-base">Caballos de Fuerza</p>
          </div>
          <div>
            <p className="text-kawasaki-green font-display font-extrabold text-3xl md:text-4xl">300+</p>
            <p className="text-gray-400 font-body text-sm md:text-base">km/h</p>
          </div>
          <div>
            <p className="text-kawasaki-green font-display font-extrabold text-3xl md:text-4xl">EDICIÓN</p>
            <p className="text-gray-400 font-body text-sm md:text-base">Limitada</p>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black-pure via-black-pure/50 to-transparent pointer-events-none" />
    </section>
  );
}
