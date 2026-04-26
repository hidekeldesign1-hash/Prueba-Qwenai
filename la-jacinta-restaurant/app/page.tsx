'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook, Utensils, Music, Wine, Calendar } from 'lucide-react';
import HeroSection from '@/sections/HeroSection';
import HistorySection from '@/sections/HistorySection';
import ServicesSection from '@/sections/ServicesSection';
import ReservationSection from '@/sections/ReservationSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      <HeroSection />
      <HistorySection />
      <ServicesSection />
      <ReservationSection />
      <Footer />
    </div>
  );
}
