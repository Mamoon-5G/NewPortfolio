import { useState, memo } from 'react';
import { GraduationCap, Award, Building2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const EducationLogo = memo(({ src, alt, bg = "bg-white" }) => {
  const [error, setError] = useState(false);

  if (error || !src) {
    return (
      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
        <GraduationCap className="w-4.5 h-4.5 text-primary" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-lg ${bg} border border-border/50 shadow-xs p-0.5 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:scale-105`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setError(true)}
        className="w-full h-full object-contain"
      />
    </div>
  );
});

const education = [
  {
    period: '2023 - 2026',
    qualification: 'B.Tech in Computer Engineering',
    institution: 'Shah & Anchor Kutchhi Engineering College (SAKEC)',
    board: 'University of Mumbai',
    result: 'CGPA: 8.50',
    honors: 'Honors in Artificial Intelligence & Machine Learning',
    logo: '/logos/sakec.jpg',
    logoBg: 'bg-white',
    desc: 'Completed undergraduate engineering coursework across data structures, algorithms, databases, operating systems, and software engineering, alongside an Honors specialization in Artificial Intelligence and Machine Learning.',
  },
  {
    period: '2020 - 2023',
    qualification: 'Diploma in Computer Engineering',
    institution: 'M.H. Saboo Siddik Polytechnic',
    board: 'Maharashtra State Board of Technical Education (MSBTE)',
    result: 'Aggregate: 86.23%',
    logo: '/logos/mhssp.jpg',
    logoBg: 'bg-white',
    desc: 'Built a practical foundation in programming languages, computer networks, database management, and core software engineering principles.',
  },
  {
    period: '2009 - 2020',
    qualification: 'SSC / Secondary School Certificate',
    institution: 'Little Star English High School',
    board: 'Maharashtra State Board (SSC)',
    result: 'Percentage: 85.40%',
    logo: '/logos/lsehs.webp',
    logoBg: 'bg-white',
    desc: 'Completed secondary schooling with a strong foundation in mathematics, science, and analytical problem solving.',
  },
];

export const Education = () => {
  return (
    <section id="education" className="relative z-10 section-padding">
      <div className="container mx-auto px-4 max-w-3xl">
        <SectionHeader label="Academic Journey" title="Education & Credentials" />
        <p className="text-center text-muted-foreground mb-10 md:mb-14 -mt-8 md:-mt-12 text-sm md:text-base max-w-2xl mx-auto">
          A connected academic progression from secondary school through a Diploma and B.Tech in Computer Engineering.
        </p>

        <div className="relative">
          {education.map((edu, i) => {
            const isLast = i === education.length - 1;

            return (
              <div key={edu.qualification} className="relative pl-8 sm:pl-10 pb-8 md:pb-10 last:pb-0">
                {/* Connected Vertical Progression Line */}
                {!isLast && (
                  <div
                    className="absolute left-3 sm:left-3.5 top-7 -bottom-7 w-0.5 -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary/35 to-primary/50 pointer-events-none z-10"
                    aria-hidden="true"
                  />
                )}

                {/* Progression Marker Dot */}
                <div
                  className="absolute left-3 sm:left-3.5 top-7 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none"
                  aria-hidden="true"
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-background border-2 border-primary glow-border flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  </div>
                </div>

                <ScrollReveal delay={i * 0.1}>
                  <article className="glass-card p-5 md:p-7 rounded-2xl group transition-all duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs md:text-sm font-mono text-primary font-semibold tracking-wide">
                        {edu.period}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                        {edu.result}
                      </span>
                    </div>

                    <div className="flex items-start gap-3.5 sm:gap-4">
                      <EducationLogo
                        src={edu.logo}
                        alt={`${edu.institution} official logo`}
                        bg={edu.logoBg}
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base md:text-lg font-bold text-foreground leading-snug">
                          {edu.qualification}
                        </h3>
                        <p className="text-sm md:text-base font-semibold text-primary mt-0.5 leading-snug">
                          {edu.institution}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary/70 border border-border/50 text-foreground/85 font-medium">
                        <Building2 className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                        {edu.board}
                      </span>
                      {edu.honors && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-primary font-medium">
                          <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          {edu.honors}
                        </span>
                      )}
                    </div>

                    <p className="text-xs md:text-sm text-muted-foreground mt-3.5 leading-relaxed">
                      {edu.desc}
                    </p>
                  </article>
                </ScrollReveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
