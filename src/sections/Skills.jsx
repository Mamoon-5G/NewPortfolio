import { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
    Code2,
    Layout,
    Server,
    Database,
    Brain,
    Cloud,
    Sparkles,
    Layers,
    Github,
    Linkedin
} from "lucide-react";

const LeetCodeLogo = ({ className, color = "#f59e0b" }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        style={{ color }}
        aria-hidden="true"
    >
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.535 5.972 5.972 0 0 0 2.456-.255 5.943 5.943 0 0 0 2.228-1.229l3.86-3.824a1.423 1.423 0 0 0 .428-.992 1.375 1.375 0 0 0-.428-.992l-1.077-1.073a1.38 1.38 0 0 0-1.956 0l-3.86 3.824a3.176 3.176 0 0 1-1.189.658 3.197 3.197 0 0 1-1.312.137 3.178 3.178 0 0 1-2.576-1.892 3.118 3.118 0 0 1-.187-.544 2.956 2.956 0 0 1-.033-1.264 2.818 2.818 0 0 1 .647-1.125l3.854-4.126 5.406-5.788A1.374 1.374 0 0 0 13.483 0zm-2.88 8.442a1.38 1.38 0 0 0-1.955 0L4.794 12.266a1.375 1.375 0 0 0 0 1.956l1.077 1.073a1.38 1.38 0 0 0 1.955 0l3.854-3.824a1.375 1.375 0 0 0 0-1.956l-1.077-1.073zM16.46 8.35a1.376 1.376 0 0 0-.96.438l-1.077 1.073a1.38 1.38 0 0 0 0 1.956l3.86 3.824a1.38 1.38 0 0 0 1.955 0l1.078-1.073a1.376 1.376 0 0 0 0-1.956l-3.86-3.824a1.376 1.376 0 0 0-.996-.438z" />
    </svg>
);

const skillCategories = [
    {
        title: "Programming Languages",
        icon: Code2,
        color: "#00d4ff",
        skills: ["JavaScript", "TypeScript", "Python", "Java", "C / C++", "HTML5", "CSS3", "PHP"]
    },
    {
        title: "Frontend Development",
        icon: Layout,
        color: "#3b82f6",
        skills: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "TanStack Query", "shadcn/ui", "Vite", "React Hook Form"]
    },
    {
        title: "Backend Development",
        icon: Server,
        color: "#8b5cf6",
        skills: ["Node.js", "Express", "Django", "REST APIs", "Streamlit", "Zod"]
    },
    {
        title: "Databases",
        icon: Database,
        color: "#10b981",
        skills: ["Cloud Firestore", "MongoDB", "MySQL"]
    },
    {
        title: "AI / Machine Learning",
        icon: Brain,
        color: "#ec4899",
        skills: ["TensorFlow", "Keras", "Convolutional Neural Networks", "NumPy & PIL"]
    },
    {
        title: "Cloud and Tools",
        icon: Cloud,
        color: "#f59e0b",
        skills: ["Firebase Auth", "Vercel", "Git", "GitHub", "VS Code", "Chrome DevTools"]
    }
];

const aiWorkflowTools = ["Claude Code", "Antigravity"];

const codingProfiles = [
    { name: "LeetCode", handle: "Mamoon-5G", href: "https://leetcode.com/u/Mamoon-5G", color: "#f59e0b", stat: "150+", statLabel: "Problems Solved", icon: LeetCodeLogo },
    { name: "GitHub", handle: "Mamoon-5G", href: "https://github.com/Mamoon-5G", color: "#8b5cf6", stat: "30+", statLabel: "Repositories", icon: Github },
    { name: "LinkedIn", handle: "mamoon-siddiquii", href: "https://linkedin.com/in/mamoon-siddiquii", color: "#0077b5", stat: "200+", statLabel: "Connections", icon: Linkedin },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.08, delayChildren: 0.1 }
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

const SkillCategoryCard = memo(({ category, index, prefersReducedMotion }) => {
    const IconComponent = category.icon;

    return (
        <motion.div
            variants={itemVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-30px" }}
            transition={{ delay: index * 0.05 }}
            whileHover={prefersReducedMotion ? {} : { y: -4 }}
            className="glass-card p-6 h-full flex flex-col group"
        >
            <div className="flex items-center gap-3.5 mb-5">
                <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: `${category.color}18` }}
                >
                    <IconComponent className="w-5 h-5" style={{ color: category.color }} aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {category.title}
                </h3>
            </div>

            <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                    <span
                        key={skill}
                        className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-secondary/70 border border-border/50 text-foreground/90 hover:border-primary/40 hover:text-primary transition-colors"
                    >
                        {skill}
                    </span>
                ))}
            </div>
        </motion.div>
    );
});

export const Skills = memo(() => {
    const prefersReducedMotion = useReducedMotion();

    return (
        <section id="skills" className="py-16 md:py-28 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <motion.div
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={containerVariants}
                    className="text-center mb-14 md:mb-16 mx-auto max-w-3xl"
                >
                    <motion.span variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-5">
                        <Layers className="w-4 h-4" aria-hidden="true" />
                        Tech Stack
                    </motion.span>
                    <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5">
                        Skills &amp; <span className="text-primary">Technologies</span>
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-muted-foreground text-base md:text-lg">
                        Core languages, frameworks, databases, and tools used across my projects and engineering work.
                    </motion.p>
                </motion.div>

                {/* 6 Core Engineering Categories */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {skillCategories.map((category, index) => (
                        <SkillCategoryCard
                            key={category.title}
                            category={category}
                            index={index}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </div>

                {/* Distinct AI-Assisted Development Workflow Strip */}
                <motion.div
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-30px" }}
                    variants={itemVariants}
                    className="glass-card p-5 md:p-6 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-border/30"
                >
                    <div className="flex items-start sm:items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-foreground">
                                AI-Assisted Development Tools
                            </h3>
                            <p className="text-xs text-muted-foreground">
                                Workflow tools used alongside manual engineering for code review, exploration, and iteration.
                            </p>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                        {aiWorkflowTools.map((tool) => (
                            <span
                                key={tool}
                                className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </motion.div>

                {/* Developer Profiles */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {codingProfiles.map((profile) => {
                        const ProfileIcon = profile.icon;
                        return (
                            <motion.a
                                key={profile.name}
                                href={profile.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-card p-6 sm:p-7 flex items-center gap-5 group"
                                whileHover={prefersReducedMotion ? {} : { y: -4 }}
                            >
                                <div
                                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                                    style={{ backgroundColor: `${profile.color}15` }}
                                >
                                    <ProfileIcon className="w-7 h-7" style={{ color: profile.color }} color={profile.color} aria-hidden="true" />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                                        {profile.name}
                                    </h4>
                                    <p className="text-xs sm:text-sm text-muted-foreground truncate">@{profile.handle}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <div className="text-2xl font-bold" style={{ color: profile.color }}>{profile.stat}</div>
                                    <div className="text-[11px] text-muted-foreground uppercase tracking-wider">{profile.statLabel}</div>
                                </div>
                            </motion.a>
                        );
                    })}
                </div>
            </div>
        </section>
    );
});

export default Skills;
