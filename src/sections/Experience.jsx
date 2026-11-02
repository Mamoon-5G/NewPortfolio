import { useState, memo } from 'react';
import { Briefcase } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const LogoBadge = memo(({ src, alt, bg = "bg-white" }) => {
  const [error, setError] = useState(false);

  return (
    <div
      className={`w-7 h-7 sm:w-8 sm:h-8 md:w-9 md:h-9 shrink-0 rounded-lg ${bg} border border-border/40 p-1 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/40 group-hover:shadow-[0_0_12px_rgba(244,63,94,0.15)]`}
    >
      {!error && src ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <Briefcase className="w-3.5 h-3.5 text-muted-foreground/60" />
      )}
    </div>
  );
});

const experiences = [
  {
    period: 'October 2026 - Present',
    title: 'System Engineer',
    company: 'Tata Consultancy Services (TCS)',
    logo: 'https://i.logos-download.com/113971/29583-s1280-f1edd59965558dfef713431e8730144a.avif/Tata_Consultancy_Services_Logo_2020-s1280.avif',
    logoBg: 'bg-neutral-900',
    desc: 'Currently working as a System Engineer contributing to enterprise software systems, scalable architecture, and engineering solutions. Collaborating with cross-functional teams to design, develop, test, and maintain robust applications adhering to industry best practices and modern development standards.',
    tags: ['Java', 'System Engineering', 'Software Engineering', 'Enterprise Solutions', 'Full Stack Development', 'Git'],
  },
  {
    period: 'March 2026 - July 2026',
    title: 'Frontend Web Developer - Intern',
    company: 'HomeFirst Finance Company (HFFC)',
    logo: 'https://homefirst-website-prod-mum.s3.ap-south-1.amazonaws.com/assets/images/icons/homeFirstLogo.svg',
    logoBg: 'bg-white',
    desc: 'Worked on building and improving web applications using React and TypeScript, with a primary focus on frontend development. Contributed to document processing tools, internal dashboards, and financial applications by building new features, improving existing user interfaces, and refactoring complex components into cleaner and more maintainable code. Worked with APIs, application state, and AI-powered features to create smooth and reliable user experiences. Also collaborated on Python and Django backend projects, where I contributed through code reviews, debugging, refactoring, and improving existing code.',
    tags: ['React', 'TypeScript', 'Python', 'Django', 'Tailwind CSS', 'TanStack Query', 'Vite', 'shadcn/ui', 'Recharts', 'REST APIs', 'Git', 'AI Tools'],
  },
  {
    period: 'June 2022 - August 2022',
    title: 'Frontend Web Developer - Intern',
    company: 'SmartByte StudyLeague IT Solutions',
    logo: 'https://smartbytecomputers.com/brand/logo-wide.webp',
    logoBg: 'bg-white',
    desc: 'Worked on developing the frontend for a Fees Management System using HTML, CSS, and JavaScript. Contributed to building user interfaces and implementing features for managing fee-related workflows and data. Collaborated closely with the PHP backend team to integrate frontend functionality with backend APIs and ensure the system worked smoothly. Also worked on improving existing features, fixing issues, and creating a responsive and user-friendly experience.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
  },
];

export const Experience = () => {
  return (
    <section id="experience" className="relative z-10 section-padding">
      <div className="container mx-auto px-4 max-w-5xl">
        <SectionHeader label="Career Journey" title="Experience that Speaks" />
        <p className="text-center text-muted-foreground mb-8 md:mb-16 -mt-8 md:-mt-12 text-sm md:text-base">
          I've had the privilege of working with diverse teams and technologies, contributing to impactful projects that drive innovation and deliver value to clients.
        </p>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-primary/50 via-secondary/50 to-transparent" />

          {experiences.map((exp, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className={`relative flex flex-col md:flex-row gap-6 md:gap-8 mb-10 md:mb-16 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-2 glow-border" />
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-6 md:text-right' : 'md:pl-6 md:text-left'} pl-8 md:pl-0`}>
                  <span className="text-xs md:text-sm font-mono text-primary">{exp.period}</span>
                </div>
                <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pl-6' : 'md:pr-6'} pl-8 md:pl-0`}>
                  <div className="glass-card p-5 md:p-5 rounded-2xl group">
                    <h3 className="text-base md:text-lg font-semibold mb-1">{exp.title}</h3>
                    <div className="flex items-center gap-2.5 mb-2 md:mb-3">
                      <LogoBadge
                        src={exp.logo}
                        alt={`${exp.company} official logo`}
                        bg={exp.logoBg}
                      />
                      <p className="text-primary text-xs md:text-sm font-medium">{exp.company}</p>
                    </div>
                    <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">{exp.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience