import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'INICIO', id: 'inicio' },
  { name: 'ESPECIFICACIONES', id: 'especificaciones' },
  { name: 'SONIDO DEL MOTOR', id: 'sound' },
  { name: 'GALERÍA', id: 'gallery' },
  { name: 'TECNOLOGÍA', id: 'technology' },
  { name: 'DETALLES', id: 'details' },
  { name: 'CONTACTO', id: 'contacto' }
];

export default function Navbar() {
  const navRef = useRef(null);
  const [activeSection, setActiveSection] = useState('inicio');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 1.8 }
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      
      let currentActive = 'inicio';

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          // Offset to trigger earlier when scrolling down
          if (rect.top <= window.innerHeight * 0.3) {
            currentActive = navItems[i].id;
            break;
          }
        }
      }

      if (currentActive !== activeSection) {
        setActiveSection(currentActive);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeSection]);

  return (
    <>
      <nav
        ref={navRef}
        style={{ padding: '20px 40px' }}
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between bg-transparent pointer-events-auto"
      >
        {/* Logo */}
        <div className="flex-shrink-0">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-white-pure italic"
            style={{ 
              fontSize: '1.3rem', 
              fontFamily: 'inherit',
              display: 'inline-block',
              borderBottom: '2px solid #39FF14',
              width: 'fit-content',
              paddingBottom: '2px'
            }}
          >
            Kawasaki
          </a>
        </div>

        {/* Nav Links + Hamburger */}
        <div className="flex items-center" style={{ gap: '40px' }}>
          <div className="hidden md:flex items-center" style={{ gap: '40px' }}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.name}
                  href={`#${item.id}`}
                  className={`font-body transition-colors duration-300 ${
                    isActive ? 'text-kawasaki-green font-bold' : 'text-white-pure hover:text-kawasaki-green'
                  }`}
                  style={{ fontSize: '0.75rem', letterSpacing: '0.2em' }}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
          {/* Hamburger */}
          <button 
            className="text-white-pure md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <svg style={{ width: '1.5rem', height: '1.5rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 z-[60] bg-black-pure flex flex-col items-center justify-center"
          >
            {/* Close button */}
            <button 
              className="absolute top-6 right-6 text-white-pure p-2 hover:text-kawasaki-green transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <svg style={{ width: '2rem', height: '2rem' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {/* Mobile Links */}
            <div className="flex flex-col items-center gap-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.name}
                    href={`#${item.id}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-display text-xl tracking-widest transition-colors duration-300 uppercase ${
                      isActive ? 'text-kawasaki-green font-bold' : 'text-white-pure hover:text-kawasaki-green'
                    }`}
                  >
                    {item.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
