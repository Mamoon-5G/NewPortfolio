import { useState, memo } from 'react';
import { Briefcase } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const LogoBadge = memo(({ logo, logoLight, logoDark, alt, badgeClass = "bg-white" }) => {
  const [error, setError] = useState(false);

  const isDualTheme = Boolean(logoDark && logoLight);
  const primarySrc = logo || logoDark || logoLight;

  if (error || !primarySrc) {
    return (
      <div className="w-7.5 h-7.5 sm:w-8 sm:h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <Briefcase className="w-3.5 h-3.5 text-primary" />
      </div>
    );
  }

  return (
    <div
      className={`w-7.5 h-7.5 sm:w-8 sm:h-8 shrink-0 rounded-lg ${badgeClass} border border-border/50 shadow-xs p-0.5 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:scale-105`}
    >
      {isDualTheme ? (
        <>
          <img
            src={logoDark}
            alt={alt}
            loading="lazy"
            onError={() => setError(true)}
            className="w-full h-full object-contain dark-only-logo"
          />
          <img
            src={logoLight}
            alt={alt}
            loading="lazy"
            onError={() => setError(true)}
            className="w-full h-full object-contain light-only-logo"
          />
        </>
      ) : (
        <img
          src={primarySrc}
          alt={alt}
          loading="lazy"
          onError={() => setError(true)}
          className="w-full h-full object-contain"
        />
      )}
    </div>
  );
});

const experiences = [
  {
    period: 'October 2026 - Present',
    title: 'System Engineer',
    company: 'Tata Consultancy Services (TCS)',
    logo: "/logos/tcs.png",
    badgeClass: 'bg-white',
    desc: 'Currently working as a System Engineer contributing to enterprise software systems, scalable architecture, and engineering solutions. Collaborating with cross-functional teams to design, develop, test, and maintain robust applications adhering to industry best practices and modern development standards.',
    tags: ['Java', 'System Engineering', 'Software Engineering', 'Enterprise Solutions', 'Full Stack Development', 'Git'],
  },
  {
    period: 'March 2026 - July 2026',
    title: 'Frontend Web Developer - Intern',
    company: 'HomeFirst Finance Company (HFFC)',
    logo: '/logos/hffc.jpg',
    badgeClass: 'bg-white',
    desc: 'Worked on building and improving web applications using React and TypeScript, with a primary focus on frontend development. Contributed to document processing tools, internal dashboards, and financial applications by building new features, improving existing user interfaces, and refactoring complex components into cleaner and more maintainable code. Worked with APIs, application state, and AI-powered features to create smooth and reliable user experiences. Also collaborated on Python and Django backend projects, where I contributed through code reviews, debugging, refactoring, and improving existing code.',
    tags: ['React', 'TypeScript', 'Python', 'Django', 'Tailwind CSS', 'TanStack Query', 'Vite', 'shadcn/ui', 'Recharts', 'REST APIs', 'Git', 'AI Tools'],
  },
  {
    period: 'June 2022 - August 2022',
    title: 'Frontend Web Developer - Intern',
    company: 'SmartByte StudyLeague IT Solutions',
    logo: '/logos/smartbyte.webp',
    badgeClass: 'bg-white',
    desc: 'Worked on developing the frontend for a Fees Management System using HTML, CSS, and JavaScript. Contributed to building user interfaces and implementing features for managing fee-related workflows and data. Collaborated closely with the PHP backend team to integrate frontend functionality with backend APIs and ensure the system worked smoothly. Also worked on improving existing features, fixing issues, and creating a responsive and user-friendly experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="relative z-10 section-padding">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeader label="Career Journey" title="Experience that Speaks" />
        <p className="text-center text-muted-foreground mb-8 md:mb-16 -mt-8 md:-mt-12 text-sm md:text-base max-w-2xl mx-auto">
          I've had the privilege of working with diverse teams and technologies, contributing to impactful projects that drive innovation and deliver value to clients.
        </p>

        <div className="relative">
          {experiences.map((exp, i) => {
            const isEven = i % 2 === 0;
            const isLast = i === experiences.length - 1;

            return (
              <div key={i} className="relative pb-10 md:pb-16 last:pb-0">
                {/* Continuous Timeline Connector to next marker */}
                {!isLast && (
                  <div
                    className="absolute left-4 md:left-1/2 top-6 -bottom-6 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary/35 to-primary/50 pointer-events-none z-10"
                    aria-hidden="true"
                  />
                )}

                {/* Timeline Marker Dot: centered at y = 24px (top-6) */}
                <div
                  className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-background border-2 border-primary glow-border flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                </div>

                {/* Animated content row: Alternates on desktop, stacked on mobile */}
                <ScrollReveal delay={i * 0.1}>
                  <div className={`relative flex flex-col md:flex-row items-start ${isEven ? '' : 'md:flex-row-reverse'}`}>
                    
                    {/* Date Slot (Even: Left | Odd: Right on desktop. Mobile: Top) */}
                    <div
                      className={`w-full md:w-1/2 ${
                        isEven ? 'md:pr-10 md:text-right' : 'md:pl-10 md:text-left'
                      } pl-10 md:pl-0 pt-0.5 md:pt-4 mb-2 md:mb-0`}
                    >
                      <span className="text-xs md:text-sm font-mono text-primary font-medium tracking-wide">
                        {exp.period}
                      </span>
                    </div>

                    {/* Card Slot (Even: Right | Odd: Left on desktop. Mobile: Below Date) */}
                    <div className={`w-full md:w-1/2 ${isEven ? 'md:pl-10' : 'md:pr-10'} pl-10 md:pl-0`}>
                      <div className="glass-card p-5 md:p-6 rounded-2xl group transition-all duration-300">
                        <h3 className="text-base md:text-lg font-semibold text-foreground mb-2 leading-snug">
                          {exp.title}
                        </h3>

                        <div className="flex items-center gap-2.5 mb-2.5">
                          <LogoBadge
                            logo={exp.logo}
                            logoLight={exp.logoLight}
                            logoDark={exp.logoDark}
                            alt={`${exp.company} official logo`}
                            badgeClass={exp.badgeClass}
                          />
                          <p className="text-primary text-xs md:text-sm font-medium leading-tight">
                            {exp.company}
                          </p>
                        </div>

                        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-4">
                          {exp.desc}
                        </p>

                        <div className="flex flex-wrap gap-2 justify-start text-left">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium border border-primary/15 transition-colors group-hover:border-primary/30"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;
