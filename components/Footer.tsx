'use client';

import { Github, Linkedin, Mail, Instagram } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/salwahafizhah', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/salwahafizhah', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com/salwahafizhah', label: 'Instagram' },
    { icon: Mail, href: 'mailto:salwahafizhah@email.com', label: 'Email' },
  ];

  return (
    <footer className="bg-black border-t border-purple-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {currentYear} Salwa Hafizhah Y. {t.footer.rights}
            </p>
            <p className="text-gray-500 text-xs mt-1">{t.footer.builtWith}</p>
          </div>

          <div className="flex space-x-4">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-purple-400 transition-colors transform hover:scale-110 duration-200"
                  aria-label={link.label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
