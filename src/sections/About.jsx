import { Code2, Cpu, Database, BookOpen } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import SectionHeader from './SectionHeader';

const highlights = [
  {
    icon: Code2,
    title: 'Full-Stack Applications',
    desc: 'Building responsive frontends with React and Next.js backed by Node.js, Express, and Django APIs.',
  },
  {
    icon: Database,
    title: 'Data & API Integration',
    desc: 'Working with MySQL, MongoDB, and Cloud Firestore alongside third-party media and product APIs.',
  },
  {
    icon: Cpu,
    title: 'Problem Solving',
    desc: 'Breaking down real-world workflows and algorithmic challenges into clean, readable, and structured code.',
  },
  {
    icon: BookOpen,
    title: 'Learning by Building',
    desc: 'Picking up new tools and engineering patterns by shipping working projects, debugging edge cases, and iterating.',
  },
];

export const About = () => {
  return (
    <section id="about" className="relative z-10 section-padding">
      <div className="container mx-auto px-6 max-w-6xl">
        <SectionHeader label="About Me" title="How I Build & Learn." />

        <div className="grid lg:grid-cols-12 gap-8 mb-12 md:mb-14 items-start">
          <ScrollReveal className="lg:col-span-7">
            <div className="space-y-5 text-muted-foreground leading-relaxed text-base md:text-lg">
              <p>
                I have a background in Computer Engineering — starting with a Diploma in Computer Engineering and completing my B.Tech in Computer Engineering with Honors in Artificial Intelligence and Machine Learning. That progression gave me a solid grounding in programming, data structures, and how software systems fit together end to end.
              </p>
              <p>
                Most of what I know comes from building practical applications rather than just reading about them. Over the past few years, I have built full-stack web projects using React, Next.js, Node.js, and databases like MySQL, MongoDB, and Cloud Firestore, while also exploring AI/ML concepts through academic coursework and small experiments.
              </p>
              <p>
                I like keeping code straightforward, readable, and maintainable — whether that means refactoring components during an internship, structuring clean API integrations, or picking up a new technology to solve a problem I ran into on a project.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.15} className="lg:col-span-5">
            <div className="glass-card p-6 md:p-7 rounded-2xl space-y-4">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                Engineering Approach
              </p>
              <p className="text-foreground leading-relaxed text-base md:text-lg font-medium">
                Start with a real problem, build a working version early, and refine the architecture as the requirements become clearer.
              </p>
              <div className="pt-3 border-t border-border/40 space-y-2.5 text-sm text-muted-foreground">
                <div className="flex items-center justify-between gap-4">
                  <span>Focus</span>
                  <span className="text-foreground font-medium text-right">Full-Stack Web Development</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Background</span>
                  <span className="text-foreground font-medium text-right">B.Tech Computer Engineering</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span>Location</span>
                  <span className="text-foreground font-medium text-right">Mumbai, India</span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 0.08}>
              <div className="glass-card p-5 md:p-6 rounded-2xl h-full group">
                <item.icon className="w-7 h-7 text-primary mb-4 transition-transform duration-300 group-hover:scale-110" />
                <h3 className="text-base md:text-lg font-semibold mb-2 text-foreground">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
