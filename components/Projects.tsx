'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import SolarSystemProject from './SolarSystemProject';

export default function Projects() {
  const { t } = useTranslation();
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Brew & Bean Coffee Shop Branding',
      category: 'branding',
      description: 'Yerel bir kahve dükkanı için logo, ambalaj ve pazarlama materyalleri dahil olmak üzere eksiksiz marka kimliği tasarımı.',
      image: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Branding', 'Logo Design', 'Packaging'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 2,
      title: 'Wanderlust Travel App Redesign',
      category: 'ui-ux',
      description: 'Geliştirilmiş kullanıcı deneyimi ve modern estetik odaklı seyahat rezervasyon uygulamasının UI/UX yeniden tasarımı.',
      image: 'https://images.pexels.com/photos/196645/pexels-photo-196645.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['UI/UX', 'Mobile App', 'Travel'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 3,
      title: 'The Mystic Forest Book Cover',
      category: 'illustration',
      description: 'El çizimi öğeler ve dijital kompozisyon içeren fantastik roman için illüstrasyonlu kitap kapağı tasarımı.',
      image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Illustration', 'Book Design', 'Fantasy'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 4,
      title: 'Corporate Annual Report',
      category: 'print',
      description: 'İnfografik ve veri görselleştirmesi ile teknoloji şirketi için modern yıllık rapor tasarımı.',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Print Design', 'Corporate', 'Data Viz'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true,
    },
    {
      id: 5,
      title: 'Restaurant Menu Design',
      category: 'print',
      description: 'Çok dilli içerikli lüks restoran için zarif menü tasarımı.',
      image: 'https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Menu Design', 'Restaurant', 'Multilingual'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
    {
      id: 6,
      title: 'E-commerce Website Design',
      category: 'ui-ux',
      description: 'Dönüşüm optimizasyonu ve kullanıcı deneyimi odaklı modern e-ticaret web sitesi tasarımı.',
      image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=600',
      tags: ['Web Design', 'E-commerce', 'UX'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false,
    },
  ];

  const categories = ['all', 'branding', 'ui-ux', 'illustration', 'print'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('projectsTitle').split(' ')[0]} <span className="text-primary">{t('projectsTitle').split(' ')[1]}</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('projectsDescription')}
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  filter === category
                    ? 'bg-primary text-white shadow-lg scale-105'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1).replace('-', '/')}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <SolarSystemProject
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>

          {/* View More Button */}
          <div className="text-center mt-12">
            <button className="glow-on-hover px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
              {t('viewAllProjects')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}