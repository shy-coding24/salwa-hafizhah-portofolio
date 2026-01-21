'use client';

import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import SectionWrapper from '@/components/SectionWrapper';

const Projects = () => {
  const { t } = useLanguage();

  return (
    <SectionWrapper id="projects">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {t.projects.title}
        </h2>
        <p className="text-gray-400 text-lg">{t.projects.subtitle}</p>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-purple-400 mx-auto mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {t.projects.items.map((project, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-purple-950/30 to-black border border-purple-900/30 rounded-2xl overflow-hidden hover:border-purple-700/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-900/30 group"
          >
            <div className="h-48 bg-gradient-to-br from-purple-900/50 to-purple-950/50 flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-transparent group-hover:from-purple-600/40 transition-all duration-300"></div>
              <Code2Icon className="h-20 w-20 text-purple-400/40 group-hover:text-purple-400/60 transition-colors" />
            </div>
            <div className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="px-3 py-1 bg-purple-950/50 text-purple-300 text-sm rounded-full border border-purple-800/30"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
  {project.github ? (
    <Button
      asChild
      variant="outline"
      size="sm"
      className="flex-1 border-purple-600 text-purple-400 hover:bg-purple-950/50"
    >
      <a href={project.github} target="_blank" rel="noopener noreferrer">
        <Github className="mr-2 h-4 w-4" />
        {t.projects.viewGithub}
      </a>
    </Button>
  ) : (
    <Button
      variant="outline"
      size="sm"
      className="flex-1 border-purple-800 text-purple-600 cursor-not-allowed opacity-50"
    >
      <Github className="mr-2 h-4 w-4" />
      Coming Soon
    </Button>
  )}

  {project.demo ? (
    <Button
      asChild
      variant="outline"
      size="sm"
      className="flex-1 border-purple-600 text-purple-400 hover:bg-purple-950/50"
    >
      <a href={project.demo} target="_blank" rel="noopener noreferrer">
        <ExternalLink className="mr-2 h-4 w-4" />
        {t.projects.viewDemo}
      </a>
    </Button>
  ) : (
    <Button
      variant="outline"
      size="sm"
      className="flex-1 border-purple-800 text-purple-600 cursor-not-allowed opacity-50"
    >
      <ExternalLink className="mr-2 h-4 w-4" />
      Coming Soon
    </Button>
  )}
</div>

            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

const Code2Icon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
    />
  </svg>
);

export default Projects;
