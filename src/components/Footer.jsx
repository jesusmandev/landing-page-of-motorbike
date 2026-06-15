'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > window.innerHeight * 0.5) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <footer className="relative w-full bg-black-dark border-t border-kawasaki-green/20">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-kawasaki-green rounded-lg flex items-center justify-center">
                <span className="font-display font-extrabold text-black-pure">H2R</span>
              </div>
              <div>
                <p className="font-display font-bold text-white-pure">KAWASAKI</p>
                <p className="font-body text-xs text-gray-500">Ninja H2R</p>
              </div>
            </div>
            <p className="text-gray-400 font-body text-sm">
              Diseñada sin compromisos. La máxima expresión del rendimiento en motocicletas.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display font-bold text-white-pure mb-6">NAVEGACIÓN</h4>
            <ul className="space-y-3">
              <li>
                <a href="#inicio" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#especificaciones" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Especificaciones
                </a>
              </li>
              <li>
                <a href="#sound" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Sonido del motor
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Galería
                </a>
              </li>
              <li>
                <a href="#technology" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Tecnología
                </a>
              </li>
              <li>
                <a href="#details" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Detalles
                </a>
              </li>
              <li>
                <a href="#contacto" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-display font-bold text-white-pure mb-6">SOPORTE</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:jesusmanuelserpa23@gmail.com" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  jesusmanuelserpa23@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  +57 3042962947
                </a>
              </li>
              <li>
                <a href="https://wa.me/573042962947" target="_blank" rel="noopener noreferrer" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  Contactar
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 font-body text-sm hover:text-kawasaki-green transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-kawasaki-green/30 to-transparent mb-8" />

        {/* Bottom footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center text-center md:text-left"
        >
          <div className="text-gray-500 font-body text-xs md:text-sm">
            <p>&copy; {currentYear} Kawasaki Heavy Industries. Todos los derechos reservados.</p>
          </div>
          <div className="flex flex-wrap gap-6 justify-center md:justify-end text-gray-500 font-body text-xs md:text-sm">
          </div>
        </motion.div>
      </div>

      {/* Top scroll button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-8 right-8 w-12 h-12 bg-kawasaki-green text-black-pure rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-kawasaki-green/50 transition-all z-40"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
