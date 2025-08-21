'use client';

import { useEffect, useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/lib/i18n';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Blog from '@/components/Blog';
import Contact from '@/components/Contact';
import Testimonials from '@/components/Testimonials';
import Achievements from '@/components/Achievements';
import Hobbies from '@/components/Hobbies';
import Footer from '@/components/Footer';
import ThemeProvider from '@/components/ThemeProvider';
import CustomCursor from '@/components/CustomCursor';
import ParticleBackground from '@/components/ParticleBackground';
import Chatbot from '@/components/Chatbot';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <main className="relative overflow-hidden">
          {/* Background Effects */}
          <ParticleBackground />
          
          {/* Custom Cursor */}
          <CustomCursor />
          
          <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Blog />
        <Testimonials />
        <Achievements />
        <Hobbies />
        <Contact />
        <Footer />
        
        {/* Chatbot */}
        <Chatbot />
        </main>
      </ThemeProvider>
    </I18nextProvider>
  );
}