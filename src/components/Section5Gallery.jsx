'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const galleryImages = [
  { id: 1, title: 'Perfil Frontal', aspect: 'square', src: `${import.meta.env.BASE_URL}pictures 2/wp1859219-the-ninja-h2r-wallpapers.jpg` },
  { id: 2, title: 'Vista Lateral', aspect: 'landscape', src: `${import.meta.env.BASE_URL}pictures 2/wp1859222-the-ninja-h2r-wallpapers.jpg` },
  { id: 3, title: 'Detalle trasero', aspect: 'portrait', src: `${import.meta.env.BASE_URL}pictures 2/wp1859228-the-ninja-h2r-wallpapers.jpg` },
  { id: 4, title: 'Vista Superior', aspect: 'square', src: `${import.meta.env.BASE_URL}pictures 2/wp2011468-ninja-h2r-wallpapers.jpg` },
  { id: 5, title: 'Detalle del motor', aspect: 'portrait', src: `${import.meta.env.BASE_URL}pictures 2/wp4982913-kawasaki-ninja-h2r-4k-wallpapers.jpg` },
  { id: 6, title: 'Toma de Acción', aspect: 'landscape', src: `${import.meta.env.BASE_URL}pictures 2/wp6291925-kawasaki-ninja-h2r-4k-wallpapers.jpg` },
];

function Lightbox({ image, onClose }) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black-pure/95 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl aspect-square bg-black-dark rounded-2xl overflow-hidden border border-kawasaki-green/30 flex items-center justify-center"
          >
            <div className="w-full h-full bg-black-pure flex items-center justify-center">
              <img 
                src={image.src} 
                alt={image.title} 
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-black-pure rounded-full border border-kawasaki-green/50 flex items-center justify-center hover:bg-kawasaki-green hover:text-black-pure transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Section5Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section id="gallery" className="relative w-full min-h-screen bg-black-pure py-20 md:py-32">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-kawasaki-green/5 rounded-full blur-3xl" />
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
            GALERÍA
          </h2>
          <p className="text-gray-400 font-body">La H2R en todo su esplendor</p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-64 md:auto-rows-80">
          {galleryImages.map((image, idx) => {
            let gridSpan = '';
            if (image.aspect === 'landscape') {
              gridSpan = 'md:col-span-2';
            } else if (image.aspect === 'portrait') {
              gridSpan = 'md:row-span-2';
            }

            return (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.02 }}
                onClick={() => setSelectedImage(image)}
                className={`${gridSpan} relative rounded-2xl overflow-hidden cursor-pointer group bg-black-dark border border-kawasaki-green/20 hover:border-kawasaki-green/50 transition-all duration-300`}
              >
                <div className="w-full h-full bg-black-pure flex items-center justify-center">
                  <img 
                    src={image.src} 
                    alt={image.title} 
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black-pure via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <p className="text-white-pure font-display font-bold">{image.title}</p>
                </div>

                {/* Zoom Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center bg-black-pure/50 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <svg className="w-8 h-8 text-white-pure" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                    />
                  </svg>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox image={selectedImage} onClose={() => setSelectedImage(null)} />
    </section>
  );
}
