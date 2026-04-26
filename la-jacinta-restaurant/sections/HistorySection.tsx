'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

export default function HistorySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="historia" className="py-20 md:py-32 bg-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: 'url("https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80")',
                }}
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-600/20 rounded-full blur-2xl" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="text-amber-600 font-semibold tracking-widest uppercase text-sm">
              Nuestra Historia
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-stone-900 mt-4 mb-6">
              Tradición y Sabor en San Ángel
            </h2>
            <div className="space-y-4 text-stone-600 leading-relaxed">
              <p>
                Ubicados en la emblemática Plaza San Jacinto, en el corazón de uno de los barrios 
                más bellos y tradicionales de la Ciudad de México, La Jacinta Restaurant ha sido 
                durante años un punto de encuentro para quienes buscan disfrutar de la auténtica 
                cocina mexicana en un ambiente cálido y acogedor.
              </p>
              <p>
                Nuestro compromiso es ofrecer una experiencia gastronómica única, combinando recetas 
                tradicionales con ingredientes frescos y de la más alta calidad. Desde nuestros 
                populares chiles en nogada hasta las deliciosas tostadas de atún, cada platillo 
                cuenta una historia de tradición y pasión culinaria.
              </p>
              <p>
                Ya sea para una cena romántica, una celebración familiar o simplemente para disfrutar 
                de buenos tragos y música en vivo, La Jacinta es tu lugar ideal en San Ángel.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-stone-200">
              <div>
                <div className="text-3xl font-bold text-amber-600">4.6</div>
                <div className="text-sm text-stone-500 mt-1">Calificación Google</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-600">1800+</div>
                <div className="text-sm text-stone-500 mt-1">Reseñas</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-amber-600">+10</div>
                <div className="text-sm text-stone-500 mt-1">Años de Experiencia</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
