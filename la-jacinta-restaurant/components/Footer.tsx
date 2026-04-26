'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Instagram, Facebook, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold mb-4">La Jacinta</h3>
            <p className="text-stone-400 leading-relaxed">
              Cocina mexicana tradicional en el corazón de San Ángel. 
              Un lugar donde la tradición se encuentra con el sabor.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-3">
              <li>
                <a href="#historia" className="text-stone-400 hover:text-amber-400 transition-colors">
                  Nuestra Historia
                </a>
              </li>
              <li>
                <a href="#servicios" className="text-stone-400 hover:text-amber-400 transition-colors">
                  Servicios
                </a>
              </li>
              <li>
                <a href="#reservaciones" className="text-stone-400 hover:text-amber-400 transition-colors">
                  Reservaciones
                </a>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/AfvTdqFmJpxNfqc48"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-stone-400 hover:text-amber-400 transition-colors"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contacto</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-stone-400 text-sm">
                  Pl. San Jacinto, San Ángel<br />
                  Ciudad de México, CDMX
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <a href="tel:+525561033530" className="text-stone-400 hover:text-amber-400 transition-colors text-sm">
                  55 6103 3530
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span className="text-stone-400 text-sm">
                  Abierto hasta las 2:00 AM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-stone-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Social Media */}
            <div className="flex gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </motion.a>
            </div>

            <p className="text-stone-500 text-sm text-center">
              © {new Date().getFullYear()} La Jacinta Restaurant. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
