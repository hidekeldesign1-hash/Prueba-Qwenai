'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Utensils, Music, Wine, Truck, Storefront, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Utensils,
    title: 'Consumo en el Lugar',
    description: 'Disfruta de nuestra amplia terraza y ambiente acogedor en la Plaza San Jacinto.',
  },
  {
    icon: Truck,
    title: 'Para Llevar',
    description: 'Lleva tus platillos favoritos a casa y sigue disfrutando del sabor de La Jacinta.',
  },
  {
    icon: Smartphone,
    title: 'Entrega a Domicilio',
    description: 'Recibe tu comida caliente y fresca en la comodidad de tu hogar.',
  },
  {
    icon: Wine,
    title: 'Bar Completo',
    description: 'Amplia selección de tragos, cocteles y bebidas para acompañar tu experiencia.',
  },
  {
    icon: Music,
    title: 'Música en Vivo',
    description: 'Disfruta de presentaciones musicales que complementan tu cena.',
  },
  {
    icon: Storefront,
    title: 'Eventos Privados',
    description: 'Espacio ideal para celebraciones familiares y eventos especiales.',
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="servicios" className="py-20 md:py-32 bg-stone-100" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-600 font-semibold tracking-widest uppercase text-sm">
            Lo Que Ofrecemos
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-4">
            Servicios y Experiencias
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">
                {service.title}
              </h3>
              <p className="text-stone-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Popular Dishes */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-lg"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-8 text-center">
            Platillos Destacados
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-amber-50 transition-colors duration-300">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">🌶️</span>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg">Chile en Nogada</h4>
                <p className="text-stone-600 text-sm mt-1">
                  El clásico mexicano con nogada cremosa y granada fresca.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-amber-50 transition-colors duration-300">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">🐟</span>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg">Tostadas de Atún</h4>
                <p className="text-stone-600 text-sm mt-1">
                  Frescas y crujientes, nuestras favoritas según los clientes.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-amber-50 transition-colors duration-300">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">🌮</span>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg">Tacos de Lengua</h4>
                <p className="text-stone-600 text-sm mt-1">
                  Suaves y llenos de sabor, preparados al momento.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-4 rounded-xl bg-stone-50 hover:bg-amber-50 transition-colors duration-300">
              <div className="w-12 h-12 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-white text-lg">🍖</span>
              </div>
              <div>
                <h4 className="font-bold text-stone-900 text-lg">Cochinita Pibil</h4>
                <p className="text-stone-600 text-sm mt-1">
                  Tradición yucateca cocinada lentamente con especias.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
