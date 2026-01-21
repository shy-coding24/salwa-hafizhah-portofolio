'use client';

import { FileText, Code2, Database } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const Skills = () => {
  const { t } = useLanguage();

  const skillCategories = [
    {
      icon: FileText,
      title: t.skills.categories.office,
      skills: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', ],
    },
    {
      icon: Code2,
      title: t.skills.categories.web,
      skills: ['HTML & CSS', 'JavaScript', 'Bootstrap', ],
    },
    {
      icon: Database,
      title: t.skills.categories.database,
      skills: ['PHP', 'MySQL', 'XAMPP', 'Git & GitHub'],
    },
  ];

  return (
    <SectionWrapper id="skills" dark>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {t.skills.title}
        </h2>
        <p className="text-gray-400 text-lg">{t.skills.subtitle}</p>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillCategories.map((category, index) => {
          const Icon = category.icon;
          return (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-8 hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-900/30"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl mb-6 mx-auto">
                <Icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white text-center mb-6">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="bg-purple-950/30 rounded-lg px-4 py-3 text-center text-gray-300 hover:bg-purple-900/40 transition-colors"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Skills;
