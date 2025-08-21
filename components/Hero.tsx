'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Download, Mail } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Image from 'next/image';

export default function Hero() {
  const { t } = useTranslation();
  const [currentRole, setCurrentRole] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const roles = t('heroRoles', { returnObjects: true }) as string[];

  useEffect(() => {
    const currentRoleText = roles[roleIndex];
    
    timeoutRef.current = setTimeout(() => {
      if (!isDeleting) {
        if (charIndex < currentRoleText.length) {
          setCurrentRole(currentRoleText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        if (charIndex > 0) {
          setCurrentRole(currentRoleText.substring(0, charIndex - 1));
          setCharIndex(charIndex - 1);
        } else {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 150);

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [charIndex, isDeleting, roleIndex, roles]);

  // Particle generation
  const particles = Array.from({ length: 30 }, (_, i) => (
    <div
      key={i}
      className="particle"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        width: `${Math.random() * 4 + 2}px`,
        height: `${Math.random() * 4 + 2}px`,
        animationDuration: `${Math.random() * 3 + 4}s`,
        animationDelay: `${Math.random() * 2}s`,
      }}
    />
  ));

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-50 via-white to-purple-100 dark:from-gray-900 dark:via-purple-900/20 dark:to-gray-900">
      {/* Particles Background */}
      <div className="particles">{particles}</div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Profile Image */}
          <div className="mb-8 fade-in">
            <div className="relative mx-auto w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-2xl">
              <Image
                src="/edasaner.jpg"
                alt="Eda Saner"
                fill
                className="object-cover profile-image-rotate"
                priority
              />
            </div>
          </div>

          {/* Name and Title */}
          <div className="mb-8">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-4 fade-in-up">
              {t('heroTitle').split(' ')[0]} <span className="text-primary">{t('heroTitle').split(' ')[1]}</span>
            </h1>
            <div className="text-2xl sm:text-3xl lg:text-4xl text-gray-600 dark:text-gray-300 font-light fade-in-up" style={{ animationDelay: '0.2s' }}>
              {t('heroDescription').includes('Passionate') ? "Ben bir " : "I'm a "}{' '}
              <span className="text-primary font-medium typing-animation">
                {currentRole}
              </span>
            </div>
          </div>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-12 fade-in-up" style={{ animationDelay: '0.4s' }}>
            {t('heroDescription')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 fade-in-up" style={{ animationDelay: '0.6s' }}>
            <a
              href="/resume.pdf"
              download
              className="glow-on-hover inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <Download className="mr-2" size={20} />
              {t('viewResume')}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-4 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              <Mail className="mr-2" size={20} />
              {t('contactMe')}
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce fade-in" style={{ animationDelay: '0.8s' }}>
            <a href="#about" className="inline-block text-gray-400 hover:text-primary transition-colors duration-300">
              <ChevronDown size={32} />
            </a>
          </div>
        </div>
      </div>

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 dark:opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </section>
  );
}