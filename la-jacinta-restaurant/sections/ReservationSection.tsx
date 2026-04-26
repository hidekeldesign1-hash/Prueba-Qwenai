'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calendar, Clock, Users, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

export default function ReservationSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Reservation request:', formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="reservaciones" className="py-20 md:py-32 bg-stone-900 text-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-amber-400 font-semibold tracking-widest uppercase text-sm">
            Reservaciones
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Reserva Tu Mesa
          </h2>
          <p className="text-stone-400 mt-4 max-w-2xl mx-auto">
            Asegura tu lugar en La Jacinta. Para grupos grandes o eventos especiales, contáctanos directamente.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Reservation Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-stone-800 rounded-2xl p-8"
          >
            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">¡Reserva Enviada!</h3>
                <p className="text-stone-400">
                  Nos pondremos en contacto contigo pronto para confirmar tu reservación.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">
                      Nombre Completo
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white placeholder-stone-400"
                      placeholder="Juan Pérez"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">
                      Teléfono
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white placeholder-stone-400"
                      placeholder="55 1234 5678"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white placeholder-stone-400"
                    placeholder="juan@ejemplo.com"
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">
                      <Calendar className="w-4 h-4 inline mr-2" />
                      Fecha
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">
                      <Clock className="w-4 h-4 inline mr-2" />
                      Hora
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white"
                    >
                      <option value="">Seleccionar</option>
                      <option value="13:00">1:00 PM</option>
                      <option value="14:00">2:00 PM</option>
                      <option value="15:00">3:00 PM</option>
                      <option value="16:00">4:00 PM</option>
                      <option value="17:00">5:00 PM</option>
                      <option value="18:00">6:00 PM</option>
                      <option value="19:00">7:00 PM</option>
                      <option value="20:00">8:00 PM</option>
                      <option value="21:00">9:00 PM</option>
                      <option value="22:00">10:00 PM</option>
                      <option value="23:00">11:00 PM</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-300 mb-2">
                      <Users className="w-4 h-4 inline mr-2" />
                      Personas
                    </label>
                    <select
                      name="guests"
                      value={formData.guests}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                        <option key={num} value={num}>{num} {num === 1 ? 'Persona' : 'Personas'}</option>
                      ))}
                      <option value="10+">Más de 10</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-stone-300 mb-2">
                    Mensaje Especial (Opcional)
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-3 bg-stone-700 border border-stone-600 rounded-xl focus:outline-none focus:border-amber-500 text-white placeholder-stone-400 resize-none"
                    placeholder="¿Alguna ocasión especial? ¿Requerimientos dietéticos?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white rounded-xl font-semibold transition-colors duration-300"
                >
                  Solicitar Reservación
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Info Cards */}
            <div className="bg-stone-800 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6">Información de Contacto</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Ubicación</h4>
                    <p className="text-stone-400">
                      Pl. San Jacinto, San Ángel TNT, San Ángel<br />
                      Álvaro Obregón, 01000 Ciudad de México, CDMX
                    </p>
                    <a
                      href="https://maps.app.goo.gl/AfvTdqFmJpxNfqc48"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-400 hover:text-amber-300 text-sm mt-2 inline-block"
                    >
                      Ver en Google Maps →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Teléfono</h4>
                    <p className="text-stone-400">55 6103 3530</p>
                    <a href="tel:+525561033530" className="text-amber-400 hover:text-amber-300 text-sm mt-2 inline-block">
                      Llamar ahora →
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-600/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">Horario</h4>
                    <p className="text-stone-400">
                      Abierto hasta las 2:00 AM<br />
                      Reabre a las 10:00 AM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            <div className="bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-4">¿Eventos Especiales?</h3>
              <p className="text-amber-100 mb-6">
                Para grupos de más de 10 personas, celebraciones especiales o eventos privados, 
                contáctanos directamente para coordinar los detalles.
              </p>
              <a
                href="tel:+525561033530"
                className="inline-block px-6 py-3 bg-white text-amber-700 rounded-xl font-semibold hover:bg-amber-50 transition-colors duration-300"
              >
                Contactar para Eventos
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
