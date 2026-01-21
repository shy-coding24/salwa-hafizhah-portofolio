import { ReactNode } from 'react';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const SectionWrapper = ({ id, children, className = '', dark = false }: SectionWrapperProps) => {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${dark ? 'bg-black' : 'bg-gradient-to-b from-black to-purple-950/20'} ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
