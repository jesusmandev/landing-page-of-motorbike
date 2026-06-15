'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export default function Section2() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax effect
      gsap.to('.section2-image', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: 1,
        },
        y: -50,
      });

      // Text fade in
      gsap.fromTo(
        '.section2-title',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: '.section2-title',
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        '.section2-text',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.2,
          scrollTrigger: {
            trigger: '.section2-text',
            start: 'top 80%',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="section2"
      ref={containerRef}
      className="relative w-full min-h-screen bg-black-dark py-20 md:py-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="section2-title text-md-display text-white-pure font-display font-extrabold mb-6 tracking-tight">
              DISEÑADA SIN COMPROMISOS
            </h2>
            <p className="section2-text text-base md:text-lg text-gray-300 font-body leading-relaxed max-w-xl">
              Cada componente de la Ninja H2R es un testimonio de ingeniería de precisión. Desde el motor sobrealimentado hasta la carrocería aerodinámica, nada se deja al azar. Este es el pináculo de la ingeniería en motocicletas.
            </p>

          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="section2-image relative aspect-square lg:aspect-auto lg:h-96 rounded-2xl overflow-hidden bg-black-pure">
              <img 
                src={`${import.meta.env.BASE_URL}pictures 2/wp6291908-kawasaki-ninja-h2r-4k-wallpapers.jpg`} 
                alt="Engineered Without Compromise" 
                className="w-full h-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
