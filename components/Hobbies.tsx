'use client';

import { Palette, Globe, Camera, BookOpen, Music, Plane } from 'lucide-react';

export default function Hobbies() {
  const hobbies = [
    {
      icon: Palette,
      title: 'Digital Art',
      description: 'Creating digital illustrations and exploring new art styles in my free time.',
      color: 'from-pink-400 to-purple-500',
      bgColor: 'from-pink-50 to-purple-50 dark:from-pink-900/20 dark:to-purple-900/20',
    },
    {
      icon: Globe,
      title: 'Language Learning',
      description: 'Currently learning Japanese and Italian to expand my linguistic horizons.',
      color: 'from-blue-400 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
    },
    {
      icon: Camera,
      title: 'Photography',
      description: 'Capturing moments and finding inspiration through street and nature photography.',
      color: 'from-yellow-400 to-orange-500',
      bgColor: 'from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20',
    },
    {
      icon: BookOpen,
      title: 'Reading',
      description: 'Passionate about fantasy novels, design books, and cultural studies literature.',
      color: 'from-green-400 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
    },
    {
      icon: Music,
      title: 'Music',
      description: 'Playing piano and exploring world music from different cultures and traditions.',
      color: 'from-purple-400 to-indigo-500',
      bgColor: 'from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20',
    },
    {
      icon: Plane,
      title: 'Travel',
      description: 'Exploring new cultures and finding design inspiration around the world.',
      color: 'from-red-400 to-pink-500',
      bgColor: 'from-red-50 to-pink-50 dark:from-red-900/20 dark:to-pink-900/20',
    },
  ];

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Hobbies & <span className="text-primary">Interests</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Beyond work, these passions fuel my creativity and provide endless inspiration for my professional projects.
            </p>
          </div>

          {/* Hobbies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {hobbies.map((hobby, index) => {
              const IconComponent = hobby.icon;
              return (
                <div
                  key={index}
                  className={`group relative bg-gradient-to-br ${hobby.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <pattern id={`pattern-${index}`} width="20" height="20" patternUnits="userSpaceOnUse">
                          <circle cx="10" cy="10" r="1" fill="currentColor"/>
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill={`url(#pattern-${index})`} />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${hobby.color} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="text-white" size={28} />
                    </div>

                    {/* Text Content */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors duration-300">
                      {hobby.title}
                    </h3>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {hobby.description}
                    </p>
                  </div>

                  {/* Hover Glow Effect */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${hobby.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl`}></div>
                </div>
              );
            })}
          </div>

          {/* Personal Philosophy */}
          <div className="mt-20 text-center">
            <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-3xl shadow-xl">
              <blockquote className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed font-light italic mb-6">
                "Creativity doesn't come from a single source—it flows from the intersection of diverse experiences, 
                cultures, and passions. Each hobby enriches my perspective and enhances my professional work."
              </blockquote>
              <div className="flex items-center justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-xl">
                  E
                </div>
                <div className="ml-4 text-left">
                  <div className="text-lg font-semibold text-gray-900 dark:text-white">Eda Saner</div>
                  <div className="text-gray-600 dark:text-gray-400">Designer & Interpreter</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}