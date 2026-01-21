'use client';

import { GraduationCap, Briefcase } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const Education = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="education" dark>
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {t.education.title}
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">{t.education.education.title}</h3>
          </div>

          {t.education.education.items.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-6 hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-900/30"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-1">{item.degree}</h4>
                  <p className="text-purple-400 font-medium">{item.institution}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-3">{item.period}</p>
              <p className="text-gray-300">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
              <Briefcase className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">{t.education.experience.title}</h3>
          </div>

          {t.education.experience.items.map((item, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-6 hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-900/30"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h4 className="text-xl font-bold text-white mb-1">{item.role}</h4>
                  <p className="text-purple-400 font-medium">{item.company}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-3">{item.period}</p>
              <p className="text-gray-300">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Education;
