'use client';

import { Download, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const Hero = () => {
  const { t } = useLanguage();

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv-salwa-hafizhah.pdf';
    link.download = 'CV-Salwa-Hafizhah-Y.pdf';
    link.click();
  };

  return (
    <SectionWrapper id="home" className="min-h-screen flex items-center pt-16">
      <div className="w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="space-y-2">
              <p className="text-purple-400 text-lg font-medium animate-fade-in">
                {t.hero.greeting}
              </p>
              <h1 className="text-5xl md:text-7xl font-bold text-white animate-fade-in-up">
                Salwa Hafizhah Y
              </h1>
              <h2 className="text-2xl md:text-3xl text-gray-300 font-light animate-fade-in-up animation-delay-200">
                {t.hero.role}
              </h2>
            </div>

            <p className="text-gray-400 text-lg max-w-2xl animate-fade-in-up animation-delay-400">
              {t.hero.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-600">
  {/* Unduh CV */}
  <Button
    onClick={handleDownloadCV}
    size="lg"
    className="bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white shadow-lg shadow-purple-900/50 transition-all duration-300 hover:scale-105"
  >
    <Download className="mr-2 h-5 w-5" />
    {t.hero.downloadCV}
  </Button>

  {/* Lihat CV */}
  <Button
    asChild
    size="lg"
    variant="outline"
    className="border-purple-600 text-purple-400 hover:bg-purple-950/50 transition-all duration-300 hover:scale-105"
  >
    <a
      href="/cv-salwa-hafizhah.pdf"
      target="_blank"
      rel="noopener noreferrer"
    >
      Lihat CV
    </a>
  </Button>

  {/* Hubungi Saya */}
  <Button
    onClick={scrollToContact}
    size="lg"
    variant="outline"
    className="border-purple-600 text-purple-400 hover:bg-purple-950/50 transition-all duration-300 hover:scale-105"
  >
    <Mail className="mr-2 h-5 w-5" />
    {t.hero.contactMe}
  </Button>
</div>

          </div>

          <div className="flex-1 flex justify-center lg:justify-end animate-fade-in-up animation-delay-800">
            <div className="relative">
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-purple-600 to-purple-900 opacity-20 blur-3xl absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-600/30 shadow-2xl shadow-purple-900/50 bg-black">
  <img
    src="/profile.jpeg"
    alt="Salwa Hafizhah Y"
    className="w-full h-full object-cover"
  />
</div>

            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
