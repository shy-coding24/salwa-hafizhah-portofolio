'use client';

import { Award } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const Certificates = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="certificates">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {t.certificates.title}
        </h2>
        <p className="text-gray-400 text-lg">
          {t.certificates.subtitle}
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {t.certificates.items.map((cert, index) => (
          <a
            key={index}
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl p-6 hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-900/30 group"
          >
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl mb-4 mx-auto group-hover:scale-110 transition-transform">
              <Award className="h-8 w-8 text-white" />
            </div>

            <div className="text-center">
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                {cert.title}
              </h3>
              <p className="text-purple-400 text-sm font-medium mb-1">
                {cert.issuer}
              </p>
              <p className="text-gray-500 text-sm">
                {cert.date}
              </p>
            </div>
          </a>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Certificates;
