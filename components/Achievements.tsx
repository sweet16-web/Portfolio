'use client';

import { Award, AlignCenterVertical as Certificate, Trophy, Target, Users, Zap } from 'lucide-react';

export default function Achievements() {
  const achievements = [
    {
      icon: Trophy,
      title: 'Design Excellence Award',
      description: 'Winner of the Regional Design Competition 2023',
      year: '2023',
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Certificate,
      title: 'Adobe Certified Expert',
      description: 'Certified in Photoshop, Illustrator, and InDesign',
      year: '2022',
      color: 'from-blue-400 to-purple-500',
    },
    {
      icon: Award,
      title: 'Interpretation Certificate',
      description: 'Professional Interpretation Certification Program',
      year: '2023',
      color: 'from-green-400 to-cyan-500',
    },
    {
      icon: Target,
      title: '50+ Projects Delivered',
      description: 'Successfully completed projects across various industries',
      year: '2024',
      color: 'from-pink-400 to-red-500',
    },
    {
      icon: Users,
      title: 'Client Satisfaction',
      description: '98% client satisfaction rate with repeat customers',
      year: 'Ongoing',
      color: 'from-indigo-400 to-purple-500',
    },
    {
      icon: Zap,
      title: 'Multilingual Expertise',
      description: 'Fluent in 5+ languages with cultural competency',
      year: '2024',
      color: 'from-orange-400 to-pink-500',
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Achievements & <span className="text-primary">Certifications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Recognition, certifications, and milestones that mark my professional journey and commitment to excellence.
            </p>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${achievement.color} shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="text-white" size={32} />
                  </div>

                  {/* Content */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-600 px-3 py-1 rounded-full">
                        {achievement.year}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>

                  {/* Hover Effect Background */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${achievement.color} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`}></div>
                </div>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="mt-20 bg-gradient-to-r from-primary to-secondary rounded-3xl p-8 md:p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center text-white">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">50+</div>
                <div className="text-white/90 font-medium">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">25+</div>
                <div className="text-white/90 font-medium">Happy Clients</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">5+</div>
                <div className="text-white/90 font-medium">Languages</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">3+</div>
                <div className="text-white/90 font-medium">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Interested in working with a certified professional?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center px-8 py-4 border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
              >
                Get In Touch
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}