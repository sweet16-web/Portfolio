'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Skills() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement>(null);
  const [animated, setAnimated] = useState(false);

  const skills = [
    { name: 'Photoshop', level: 95, category: 'Design' },
    { name: 'Illustrator', level: 90, category: 'Design' },
    { name: 'Figma', level: 88, category: 'Design' },
    { name: 'InDesign', level: 85, category: 'Design' },
    { name: 'English', level: 95, category: 'Languages' },
    { name: 'Spanish', level: 80, category: 'Languages' },
    { name: 'French', level: 75, category: 'Languages' },
    { name: 'German', level: 70, category: 'Languages' },
    { name: 'Interpretation', level: 78, category: 'Professional' },
    { name: 'Translation', level: 85, category: 'Professional' },
    { name: 'Branding', level: 92, category: 'Professional' },
    { name: 'UI/UX Design', level: 80, category: 'Professional' },
  ];

  const designSkills = skills.filter(skill => skill.category === 'Design');
  const languageSkills = skills.filter(skill => skill.category === 'Languages');
  const professionalSkills = skills.filter(skill => skill.category === 'Professional');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !animated) {
            setAnimated(true);
            const progressBars = entry.target.querySelectorAll('.progress-bar');
            progressBars.forEach((bar) => {
              setTimeout(() => {
                bar.classList.add('animate');
              }, Math.random() * 1000);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [animated]);

  const SkillCategory = ({ title, skills, color }: { title: string; skills: any[]; color: string }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
        {title}
      </h3>
      <div className="space-y-4">
        {skills.map((skill) => (
          <div key={skill.name}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {skill.name}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {skill.level}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`progress-bar h-2 rounded-full bg-gradient-to-r ${color}`}
                style={{ '--tw-scale-x': skill.level / 100 } as any}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" ref={sectionRef} className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {t('skillsTitle').split(' ')[0]} <span className="text-primary">{t('skillsTitle').split(' ')[1]}</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {t('skillsDescription')}
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <SkillCategory
              title={t('designTools')}
              skills={designSkills}
              color="from-purple-500 to-pink-500"
            />
            <SkillCategory
              title={t('languages')}
              skills={languageSkills}
              color="from-blue-500 to-cyan-500"
            />
            <SkillCategory
              title={t('professional')}
              skills={professionalSkills}
              color="from-orange-500 to-red-500"
            />
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary to-secondary p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                {t('continuousLearning')}
              </h3>
              <p className="text-white/90 max-w-2xl mx-auto">
                {t('continuousLearningText')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}