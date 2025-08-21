'use client';

import { useEffect, useRef } from 'react';
import { Heart, Globe, Palette } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('aboutTitle').split(' ')[0]} <span className="text-primary">{t('aboutTitle').split(' ')[1] || 'Me'}</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6 animate-on-scroll">
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {t('aboutText1')}
              </p>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {t('aboutText2')}
              </p>

              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {t('aboutText3')}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('projectsCompleted')}</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">5+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{t('languagesSpoken')}</div>
                </div>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="space-y-6 animate-on-scroll">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-6 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                    <Palette className="text-primary" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Creative Vision</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Transforming ideas into visually compelling designs that tell stories and evoke emotions.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-6 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mr-4">
                    <Globe className="text-blue-500" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Cultural Bridge</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Connecting different cultures through thoughtful design and multilingual communication.
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mr-4">
                    <Heart className="text-accent" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Passionate Work</h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Every project is approached with dedication, creativity, and attention to detail.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}