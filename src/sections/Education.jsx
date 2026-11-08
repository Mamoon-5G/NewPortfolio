import { useState, memo } from 'react';
import { GraduationCap } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const EducationLogo = memo(({ src, alt, bg = "bg-white" }) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <GraduationCap className="w-4 h-4 text-primary" />
      </div>
    );
  }

  return (
    <div
      className={`w-8.5 h-8.5 sm:w-9 sm:h-9 shrink-0 rounded-lg ${bg} border border-border/50 shadow-xs p-0.5 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:scale-105`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setError(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
});

const education = [
  {
    period: '2023 - 2026',
    title: 'Bachelor of Technology in Computer Science and Engineering',
    school: 'Shah and Anchor Kutchhi Engineering College, Mumbai',
    logo: '/logos/sakec.jpg',
    logoBg: 'bg-white',
    desc: 'Graduated with a CGPA of 8.5, with coursework focused on data structures, algorithms, databases, and software engineering. Completed a capstone project on building a scalable web application for real-time data visualization.',
  },
  {
    period: '2020 - 2023',
    title: 'Diploma in Computer Engineering',
    school: 'M.H Saboo Siddik Polytechnic, Mumbai',
    logo: '/logos/mhssp.jpg',
    logoBg: 'bg-white',
    desc: 'Graduated with a percentage of 86%, with coursework focused on programming languages, computer networks, and software development. Completed a project on developing a mobile application for local event management.',
  },
  {
    period: '2009 - 2020',
    title: 'Secondary School Certificate (SSC) - Class X',
    school: 'Little Star English High School',
    logo: '/logos/lsehs.webp',
    logoBg: 'bg-white',
    desc: 'Graduated with a percentage of 85.40% under the Maharashtra State Board (SSC), building a strong foundation in core academics and analytical skills.',
  },
];

export const Education = () => {
  return (
    <section id="education" className="relative z-10 section-padding">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeader label="Academic Journey" title="Education that Shapes" />
        <p className="text-center text-muted-foreground mb-8 md:mb-16 -mt-8 md:-mt-12 text-sm md:text-base">
          My academic journey has been a blend of rigorous coursework and hands-on projects, providing me with a strong foundation in computer science principles and practical skills.
        </p>

        <div className="space-y-6 md:space-y-8">
          {education.map((edu, i) => (
            <ScrollReveal key={i} delay={i * 0.15}>
              <div className="glass-card p-5 md:p-7 rounded-2xl group transition-all duration-300">
                <div className="flex items-start gap-3.5 sm:gap-4">
                  <EducationLogo
                    src={edu.logo}
                    alt={`${edu.school} official logo`}
                    bg={edu.logoBg}
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-xs md:text-sm font-mono text-primary font-medium">{edu.period}</span>
                    <h3 className="text-base md:text-lg font-semibold mt-1 text-foreground">{edu.title}</h3>
                    <p className="text-xs md:text-sm text-muted-foreground font-medium mt-1">{edu.school}</p>
                    <p className="text-xs md:text-sm text-muted-foreground mt-3 leading-relaxed">{edu.desc}</p>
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

export default Education;
