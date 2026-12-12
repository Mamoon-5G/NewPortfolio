import { memo, useMemo, useRef } from "react";
import { Button } from "@/components/Button";
import { ArrowRight, ChevronDown, Github, Instagram, Linkedin, Twitter, Code2, Download } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const skills = [
    "JavaScript", "TypeScript", "Python", "Java", "C / C++", "HTML5", "CSS3",
    "React", "Next.js", "Tailwind CSS", "Node.js", "Express", "Django",
    "Cloud Firestore", "MongoDB", "MySQL", "TensorFlow", "REST APIs", "Git", "GitHub"
];

const FloatingBadge = memo(({ children, delay, className }) => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <motion.div
            className={`glass rounded-xl px-4 py-3 cursor-default ${className}`}
            animate={prefersReducedMotion ? {} : {
                y: [0, -5, 0],
                rotate: [0, 1, -1, 0]
            }}
            transition={{
                duration: 5 + delay,
                repeat: Infinity,
                ease: "easeInOut",
                delay
            }}
            whileHover={prefersReducedMotion ? {} : { scale: 1.06, rotate: 0 }}
        >
            {children}
        </motion.div>
    );
});

const SkillItem = memo(({ skill }) => (
    <span className="text-xs sm:text-sm md:text-base lg:text-lg font-medium text-muted-foreground hover:text-primary transition-colors duration-300 whitespace-nowrap group">
        {skill}
        <span className="mx-2.5 sm:mx-3.5 text-primary/35 group-hover:text-primary text-[9px] sm:text-xs" aria-hidden="true">◆</span>
    </span>
));

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.15
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

const textVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" }
    }
};

export const Hero = memo(() => {
    const prefersReducedMotion = useReducedMotion();
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 150]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, prefersReducedMotion ? 1 : 0]);

    const socialLinks = useMemo(() => [
        { icon: Github, href: "https://github.com/Mamoon-5G", label: "GitHub Profile" },
        { icon: Linkedin, href: "https://linkedin.com/in/mamoon-siddiquii", label: "LinkedIn Profile" },
        { icon: Code2, href: "https://leetcode.com/u/Mamoon-5G", label: "LeetCode Profile" },
        { icon: Twitter, href: "https://twitter.com/MamoonAhmadSidd", label: "Twitter Profile" },
        { icon: Instagram, href: "https://instagram.com/m_a_siddiqui_5g", label: "Instagram Profile" }
    ], []);

    return (
        <section id="hero" ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden">
            <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{ y, opacity }}
                aria-hidden="true"
            >
                <div className="absolute inset-0 bg-transparent" />
            </motion.div>

            <div className="container mx-auto px-6 pt-28 sm:pt-32 pb-20 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    animate="visible"
                    className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center max-w-7xl mx-auto"
                >
                    <div className="space-y-7 sm:space-y-8 lg:col-span-7 xl:col-span-7">
                        <motion.div variants={itemVariants}>
                            <motion.span
                                className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full glass text-xs sm:text-sm font-medium"
                                whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                            >
                                <span className="text-primary font-semibold">Computer Engineer</span>
                                <span className="text-muted-foreground/60" aria-hidden="true">|</span>
                                <span className="text-foreground/90">Software Developer</span>
                            </motion.span>
                        </motion.div>

                        <div className="space-y-4 md:space-y-6">
                            <motion.h1
                                variants={itemVariants}
                                className="text-4xl sm:text-5xl lg:text-6xl xl:text-[4.65rem] font-bold leading-[1.08] tracking-tight"
                            >
                                <motion.span variants={textVariants} className="block">
                                    Building Ideas
                                </motion.span>
                                <motion.span variants={textVariants} className="block">
                                    Into{" "}
                                    <span className="text-primary">Working</span>
                                </motion.span>
                                <motion.span variants={textVariants} className="block text-primary">
                                    Software.
                                </motion.span>
                            </motion.h1>

                            <motion.p
                                variants={itemVariants}
                                className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed font-light"
                            >
                                I enjoy turning practical ideas into working applications — from{" "}
                                <span className="text-foreground font-medium underline underline-offset-8 decoration-primary/30">
                                    full-stack web systems
                                </span>{" "}
                                to applied AI tools built to solve real-world problems.
                            </motion.p>
                        </div>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-wrap gap-4 sm:gap-5 items-center"
                        >
                            <motion.a
                                href="#contact"
                                whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                                className="inline-block rounded-full"
                            >
                                <Button as="span" size="lg" className="rounded-full px-7 sm:px-8 group bg-foreground text-background hover:bg-foreground/90 border-none">
                                    Get in Touch
                                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </motion.a>

                            <motion.a
                                href="https://drive.google.com/file/d/11vOcNRJfDh84g-Ril3KbSSpYM8eJK1-R/view"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                                whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                                className="inline-block rounded-full"
                            >
                                <Button as="span" size="lg" variant="secondary" className="rounded-full px-7 sm:px-8 group">
                                    Download CV
                                    <Download className="w-4 h-4 ml-1 group-hover:-translate-y-0.5 transition-transform" />
                                </Button>
                            </motion.a>

                            <div className="flex gap-3">
                                {socialLinks.slice(0, 3).map((link) => (
                                    <motion.a
                                        key={link.label}
                                        href={link.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 rounded-full glass border-border/10 hover:border-primary/40 hover:text-primary transition-all"
                                        whileHover={prefersReducedMotion ? {} : { y: -4 }}
                                        aria-label={link.label}
                                        title={link.label}
                                    >
                                        <link.icon className="w-5 h-5" />
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div variants={itemVariants} className="pt-6 sm:pt-8">
                            <div className="flex items-center gap-10">
                                <div>
                                    <div className="text-2xl sm:text-3xl font-bold">30+</div>
                                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">GitHub Repositories</div>
                                </div>
                                <div>
                                    <div className="text-2xl sm:text-3xl font-bold">150+</div>
                                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">DSA Problems Solved</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        variants={itemVariants}
                        className="relative lg:col-span-5"
                    >
                        <div className="relative max-w-sm mx-auto xl:max-w-md">
                            <motion.div
                                className="absolute inset-0 rounded-3xl"
                                animate={prefersReducedMotion ? {} : {
                                    boxShadow: [
                                        "0 0 30px var(--primary-color)",
                                        "0 0 60px var(--primary-color)",
                                        "0 0 30px var(--primary-color)",
                                    ],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                style={{ opacity: 0.15 }}
                                aria-hidden="true"
                            />
                            <motion.div
                                className="relative glass rounded-3xl p-2 glow-border"
                                whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="relative overflow-hidden rounded-2xl">
                                    <motion.img
                                        src="/profile.png"
                                        alt="Portrait of Mamoon Siddiqui, Computer Engineer and Software Developer"
                                        className="w-full aspect-4/5 object-cover"
                                        fetchPriority="high"
                                        decoding="async"
                                        whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
                                        transition={{ duration: 0.5 }}
                                    />
                                    <div className="absolute inset-0 bg-linear-to-t from-background/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            </motion.div>

                            <FloatingBadge delay={0} className="absolute -bottom-4 -right-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" aria-hidden="true" />
                                    <span className="text-sm font-medium">Open to Work</span>
                                </div>
                            </FloatingBadge>

                            <FloatingBadge delay={0.5} className="absolute -top-4 -left-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-primary">1+</div>
                                    <div className="text-xs text-muted-foreground">Years Exp.</div>
                                </div>
                            </FloatingBadge>

                            <motion.div
                                className="absolute -top-8 left-1/2 -translate-x-1/2 glass rounded-full px-4 py-1.5 whitespace-nowrap"
                                animate={prefersReducedMotion ? {} : { y: [0, -5, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <span className="text-xs text-primary font-medium">Software Developer</span>
                            </motion.div>
                        </div>
                    </motion.div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    className="mt-14 sm:mt-20 lg:mt-24"
                >
                    <p className="text-xs sm:text-sm text-muted-foreground mb-4 text-center font-medium tracking-wider uppercase">
                        Core Technologies
                    </p>
                    <div
                        className="relative overflow-hidden group border-0 border-none outline-none"
                        style={{
                            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                        }}
                    >
                        <div className="flex py-2 sm:py-3 animate-marquee whitespace-nowrap w-max">
                            <div className="flex gap-4 sm:gap-6 pr-4 sm:pr-6">
                                {skills.map((skill, index) => (
                                    <SkillItem key={`set1-${index}`} skill={skill} />
                                ))}
                            </div>
                            <div className="flex gap-4 sm:gap-6 pr-4 sm:pr-6" aria-hidden="true">
                                {skills.map((skill, index) => (
                                    <SkillItem key={`set2-${index}`} skill={skill} />
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2"
            >
                <a
                    href="#about"
                    className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 group"
                    aria-label="Scroll to About section"
                >
                    <span className="text-xs uppercase tracking-widest font-medium mb-2 group-hover:tracking-wider transition-all">
                        Scroll Down
                    </span>
                    <motion.div
                        animate={prefersReducedMotion ? {} : { y: [0, 8, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                    >
                        <ChevronDown className="w-6 h-6 group-hover:translate-y-1 transition-transform" />
                    </motion.div>
                </a>
            </motion.div>
        </section>
    );
});

export default Hero;
