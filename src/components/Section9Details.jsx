'use client';

import { motion } from 'framer-motion';

const details = [
  {
    title: 'DISEÑO RADICAL',
    description:
      'La H2R es una obra maestra de forma y función. Cada línea y cada curva están diseñadas para cortar el aire a más de 300 km/h. Sin compromisos, solo perfección.',
    image: `${import.meta.env.BASE_URL}pictures 2/wp1859224-the-ninja-h2r-wallpapers.jpg`,
    alignment: 'left',
  },
  {
    title: 'RENDIMIENTO EXTREMO',
    description:
      'Diseñada para dominar la pista. El motor sobrealimentado entrega unos asombrosos 326 caballos de fuerza, propulsando la H2R de 0 a 200 km/h en 2.5 segundos.',
    image: `${import.meta.env.BASE_URL}pictures 2/wp1890101-kawasaki-h2-wallpapers.jpg`,
    alignment: 'right',
  },
  {
    title: 'INGENIERÍA PRECISA',
    description:
      'Cada componente se calcula y prueba con precisión. Desde el chasis multitubular hasta la geometría de suspensión, no se deja nada al azar.',
    image: `${import.meta.env.BASE_URL}pictures 2/wp2222069-kawasaki-ninja-h2-wallpapers.jpg`,
    alignment: 'left',
  },
  {
    title: 'MATERIALES PREMIUM',
    description:
      'Carrocería de fibra de carbono, escape de titanio, aluminio. Solo los mejores materiales son seleccionados para la H2R. Peso minimizado, rendimiento maximizado.',
    image: `${import.meta.env.BASE_URL}pictures 2/wp4078163-kawasaki-ninja-wallpapers.jpg`,
    alignment: 'right',
  },
  {
    title: 'PRECISIÓN SIN LÍMITES',
    description:
      'Ensamblada a mano por maestros técnicos. Cada H2R es una obra de arte. Su producción limitada garantiza exclusividad y calidad sin concesiones.',
    image: `${import.meta.env.BASE_URL}pictures 2/wp5194798-kawasaki-ninja-h2r-4k-wallpapers.jpg`,
    alignment: 'left',
  },
];

function DetailCard({ detail, index }) {
  const isLeft = detail.alignment === 'left';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="mb-16 md:mb-32"
    >
      <div className={`grid grid-cols-1 ${index % 2 === 0 ? 'md:grid-cols-2' : 'md:grid-cols-2'} gap-12 lg:gap-16 items-center`}>
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={isLeft ? 'md:order-1' : 'md:order-2'}
        >
          <div className="aspect-square md:aspect-auto md:h-96 rounded-2xl overflow-hidden bg-gradient-to-br from-kawasaki-green/10 to-black-dark border border-kawasaki-green/30 flex items-center justify-center group cursor-pointer">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="w-full h-full flex items-center justify-center relative bg-black-pure"
            >
              <img 
                src={detail.image} 
                alt={detail.title} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
              />

              {/* Overlay text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black-pure via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 pointer-events-none">
                <p className="text-white-pure font-display font-bold">{detail.title}</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: isLeft ? 30 : -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className={isLeft ? 'md:order-2' : 'md:order-1'}
        >
          <div className="mb-6">
            <motion.h3
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-2xl md:text-3xl lg:text-4xl font-display font-extrabold text-white-pure mb-4 tracking-tight"
            >
              {detail.title}
            </motion.h3>
            <div className="w-12 h-1 bg-kawasaki-green rounded-full" />
          </div>

          <p className="text-base md:text-lg text-gray-400 font-body leading-relaxed mb-8">
            {detail.description}
          </p>


        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Section9Details() {
  return (
    <section id="details" className="relative w-full min-h-screen bg-black-pure py-20 md:py-32">
      {/* Background */}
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
          className="text-center mb-16 md:mb-32"
        >
          <h2 className="text-md-display text-white-pure font-display font-extrabold mb-4">
            DETALLES QUE IMPORTAN
          </h2>
          <p className="text-gray-400 font-body">La intersección entre el arte y la ingeniería</p>
        </motion.div>

        {/* Details */}
        <div>
          {details.map((detail, idx) => (
            <DetailCard key={idx} detail={detail} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
