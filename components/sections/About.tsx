'use client';

import { Code, Lightbulb, Users, Target } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const About = () => {
  const { t } = useLanguage();

  const highlights = [
    { icon: Code, text: t.about.qualities.split(' • ')[0] },
    { icon: Users, text: t.about.qualities.split(' • ')[1] },
    { icon: Lightbulb, text: t.about.qualities.split(' • ')[2] },
    { icon: Target, text: t.about.qualities.split(' • ')[3] },
  ];

  return (
    <SectionWrapper id="about">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.about.title}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto"></div>
        </div>

        <div className="space-y-8">
          <div className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-800/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-900/20">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              {t.about.description}
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              {t.about.passion}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-purple-950/50 to-black border border-purple-900/30 rounded-xl p-6 text-center hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-900/30"
                >
                  <Icon className="h-8 w-8 text-purple-400 mx-auto mb-3" />
                  <p className="text-gray-300 text-sm font-medium">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
