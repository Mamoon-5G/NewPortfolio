import { memo, useState, useEffect, useRef } from "react";
import { ArrowUpRight, Github, ExternalLink, BookOpen, X, Layers, CheckCircle2, Cpu, Lightbulb, Wrench, Target } from "lucide-react";
import { BorderButton } from "@/components/BorderButton";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const featuredProject = {
    title: "Watchly – Personal Media Tracking Platform",
    subtitle: "Movies, TV Series, Anime & Books Tracker with Shareable Public Profiles",
    description:
        "A full-stack media tracking application built to organize movies, TV series, anime, and books into Pending and Finished lists. Integrates TMDB and Open Library APIs for automatic metadata and poster lookup, Firebase Authentication for owner editing, Cloud Firestore for real-time synchronization, and public profiles at /username.",
    image: "/projects/watchly.png",
    technologies: [
        "Next.js 16",
        "React 19",
        "TypeScript",
        "Firebase Auth",
        "Cloud Firestore",
        "Tailwind CSS v4",
        "Framer Motion",
        "Zod"
    ],
    highlights: [
        "Movies, TV series, anime & books tracking across Pending and Finished lists",
        "TMDB & Open Library API integrations for metadata and poster retrieval",
        "Real-time Cloud Firestore listeners (onSnapshot) with security rules",
        "Shareable public /username profile (e.g. /mamoon) requiring no viewer login"
    ],
    link: "https://watch-list-2.vercel.app/mamoon",
    github: "https://github.com/Mamoon-5G/watchList-2.0",
    category: "Featured Full-Stack",
    color: "#8b5cf6",
    caseStudy: {
        problem:
            "Entertainment tracking easily gets fragmented across notes, browser tabs, and separate category-specific trackers. Sharing a watchlist or reading list with friends also tends to break down when viewers are forced to sign up just to browse someone else's recommendations.",
        whyBuilt:
            "I wanted a single personal media workspace where I could keep Pending and Finished lists across movies, series, anime, and books in one interface, pull titles and posters automatically instead of typing metadata by hand, and share everything through a clean public link (/mamoon).",
        features: [
            "Dedicated tracking across 4 media categories: Movies, TV Series, Anime, and Books",
            "Pending and Finished organization, including season tracking where applicable for episodic entries",
            "Search and automatic metadata + poster integration via TMDB and Open Library APIs",
            "Publicly accessible /username profiles alongside authenticated email/password owner management"
        ],
        architecture: [
            "Frontend: Next.js 16 (App Router & Server Components), React 19, TypeScript, Tailwind CSS v4, Framer Motion",
            "Validation: React Hook Form paired with Zod schemas for consistent client and server input validation",
            "API Layer: Next.js API routes bridging external TMDB and Open Library media metadata requests",
            "Auth & Database: Firebase Authentication (email/password) and Cloud Firestore with real-time onSnapshot sync"
        ],
        challenges: [
            "Normalizing heterogeneous API responses: TMDB (film/TV/anime) and Open Library (books) use different schemas, identifiers, and cover URL formats, requiring a unified media item structure before writing to Firestore.",
            "Public/private access boundary: Configuring Firestore security rules so anyone can read public /username collections without authentication while restricting all writes to the authenticated account owner.",
            "Keeping list updates responsive: Combining Firestore onSnapshot real-time listeners with validated form states so additions and status changes stay synchronized."
        ],
        learned: [
            "Structuring Next.js App Router applications with Server Components and API routes around third-party APIs",
            "Designing Cloud Firestore data models and security rules for public read / authenticated write workflows",
            "Enforcing end-to-end TypeScript types and Zod validation across React 19 forms"
        ]
    }
};

const secondaryProjects = [
    {
        title: "NutriScan – Barcode & AI Food Analyzer",
        description:
            "React frontend and Node.js/Express backend workflow using ZXing barcode scanning and the OpenFoodFacts API to inspect nutrition grades, eco-scores, ingredients, and allergens, alongside AI-assisted food insights, healthier alternatives, and image-based analysis for unpackaged items.",
        image: "/projects/nutriscan.png",
        technologies: ["React", "Node.js", "Express", "ZXing", "OpenFoodFacts API", "AI Analysis"],
        link: "https://nutri-scanner-one.vercel.app/",
        github: "https://github.com/Mamoon-5G/NutriScan",
        category: "Full Stack + AI",
        color: "#ec4899",
    },
    {
        title: "TB Detection – Chest X-Ray Screening",
        description:
            "End-to-end Streamlit web application screening frontal chest X-rays for pulmonary tuberculosis using a custom VGG-style 2D convolutional neural network. Performs grayscale conversion, 128×128 resizing, normalization, and cached TensorFlow/Keras inference.",
        image: "/projects/tb-detection.png",
        technologies: ["Python", "TensorFlow", "Keras", "Streamlit", "CNN"],
        link: "https://ms-tb-detection.streamlit.app/",
        github: "https://github.com/Mamoon-5G/tb-detection",
        category: "AI / ML",
        color: "#06b6d4",
    },
    {
        title: "Ammar Group of Companies",
        description:
            "Production corporate web platform built for Ammar Group of Companies to showcase its products and services. Implemented with a React frontend, Node.js and Express backend, and a MySQL database.",
        image: "/projects/ammar-group.png",
        technologies: ["React", "Node.js", "Express", "MySQL"],
        link: "https://www.ammargroup.in",
        category: "Corporate Web",
        color: "#00d4ff",
    }
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12, delayChildren: 0.1 }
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

const WatchlyCaseStudyModal = ({ isOpen, onClose, project }) => {
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        const handleKeyDown = (e) => {
            if (e.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    const cs = project.caseStudy;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
                    onClick={onClose}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="watchly-case-study-title"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 12, scale: 0.97 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl glass-strong border border-border/80 bg-background/95 p-6 sm:p-8 shadow-2xl"
                    >
                        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-border/50">
                            <div>
                                <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                                    Project Case Study
                                </span>
                                <h3 id="watchly-case-study-title" className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                                    {project.title}
                                </h3>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {project.subtitle}
                                </p>
                            </div>
                            <button
                                ref={closeButtonRef}
                                type="button"
                                onClick={onClose}
                                className="p-2 rounded-full glass border border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors cursor-pointer shrink-0"
                                aria-label="Close case study"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed">
                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <Target className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    1. The Problem
                                </h4>
                                <p className="text-muted-foreground">{cs.problem}</p>
                            </section>

                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <Lightbulb className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    2. Why I Built It
                                </h4>
                                <p className="text-muted-foreground">{cs.whyBuilt}</p>
                            </section>

                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    3. Main Features
                                </h4>
                                <ul className="space-y-1.5 text-muted-foreground list-disc pl-5">
                                    {cs.features.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </section>

                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <Cpu className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    4. Technology Stack &amp; Architecture
                                </h4>
                                <ul className="space-y-1.5 text-muted-foreground list-disc pl-5">
                                    {cs.architecture.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </section>

                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <Wrench className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    5. Challenges &amp; Technical Decisions
                                </h4>
                                <ul className="space-y-2 text-muted-foreground list-disc pl-5">
                                    {cs.challenges.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </section>

                            <section className="space-y-2">
                                <h4 className="flex items-center gap-2 text-base font-semibold text-foreground">
                                    <Layers className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                                    6. What I Learned
                                </h4>
                                <ul className="space-y-1.5 text-muted-foreground list-disc pl-5">
                                    {cs.learned.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </section>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 mt-6 border-t border-border/50">
                            <div className="flex flex-wrap gap-3">
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Open Live App (/mamoon)
                                </a>
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg glass border border-border hover:bg-secondary/60 text-foreground transition-colors"
                                >
                                    <Github className="w-4 h-4" />
                                    GitHub Repository
                                </a>
                            </div>
                            <button
                                type="button"
                                onClick={onClose}
                                className="px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

const ProjectCard = memo(({ project, prefersReducedMotion }) => {
    const [imageLoaded, setImageLoaded] = useState(false);

    return (
        <motion.article
            variants={itemVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="group relative h-full"
        >
            <div className="glass-card h-full flex flex-col border-border/15 bg-surface/30">
                <div className="relative overflow-hidden aspect-[4/3]">
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-muted/20 animate-shimmer" />
                    )}
                    <motion.img
                        src={project.image}
                        alt={`${project.title} application preview`}
                        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-500"
                        onLoad={() => setImageLoaded(true)}
                        loading="lazy"
                        decoding="async"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: imageLoaded ? 1 : 0 }}
                        whileHover={prefersReducedMotion ? {} : { scale: 1.04 }}
                    />

                    <div className="absolute top-3.5 right-3.5">
                        <span
                            className="px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full glass border-border/20"
                            style={{ color: project.color }}
                        >
                            {project.category}
                        </span>
                    </div>

                    <div
                        className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]"
                        aria-hidden="true"
                    >
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            tabIndex={-1}
                            className="w-10 h-10 rounded-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xl border border-white/20"
                        >
                            <ExternalLink className="w-4 h-4" />
                        </a>
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                tabIndex={-1}
                                className="w-10 h-10 rounded-full bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white flex items-center justify-center hover:scale-110 transition-transform shadow-xl border border-white/20"
                            >
                                <Github className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                </div>

                <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg md:text-xl font-bold mb-2.5 tracking-tight group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>

                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                            {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="px-2.5 py-0.5 text-[11px] font-semibold tracking-wide bg-primary/10 text-primary border border-primary/20 rounded-full"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-start gap-2 pt-3 border-t border-border/20">
                        {project.link && (
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all shadow-sm"
                            >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                Live Demo
                            </a>
                        )}
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg glass hover:bg-secondary/60 text-foreground active:scale-95 transition-all border border-border"
                            >
                                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                                Source Code
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
});

export const Projects = memo(() => {
    const prefersReducedMotion = useReducedMotion();
    const [watchlyImageLoaded, setWatchlyImageLoaded] = useState(false);
    const [isCaseStudyOpen, setIsCaseStudyOpen] = useState(false);

    return (
        <section id="projects" className="py-16 md:py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10 max-w-7xl">
                <motion.div
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={containerVariants}
                    className="text-center mb-12 md:mb-14 mx-auto max-w-3xl"
                >
                    <motion.span
                        variants={itemVariants}
                        className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
                    >
                        Selected Work
                    </motion.span>
                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5"
                    >
                        Featured <span className="text-primary">Projects</span>
                    </motion.h2>
                    <motion.p
                        variants={itemVariants}
                        className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto"
                    >
                        Practical full-stack and applied AI applications built end to end, starting with my flagship media tracking platform.
                    </motion.p>
                </motion.div>

                {/* Tier 1: Flagship Featured Project (Watchly) */}
                <motion.article
                    variants={itemVariants}
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="glass-card border-primary/25 bg-surface/40 rounded-2xl overflow-hidden mb-10 group"
                >
                    <div className="grid lg:grid-cols-12 items-stretch">
                        <div className="relative lg:col-span-5 overflow-hidden aspect-[16/10] lg:aspect-auto min-h-[240px]">
                            {!watchlyImageLoaded && (
                                <div className="absolute inset-0 bg-muted/20 animate-shimmer" />
                            )}
                            <motion.img
                                src={featuredProject.image}
                                alt="Watchly personal media tracking platform preview"
                                className="w-full h-full object-cover object-top transition-transform duration-500"
                                onLoad={() => setWatchlyImageLoaded(true)}
                                loading="lazy"
                                decoding="async"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: watchlyImageLoaded ? 1 : 0 }}
                                whileHover={prefersReducedMotion ? {} : { scale: 1.03 }}
                            />
                            <div className="absolute top-4 left-4 flex items-center gap-2">
                                <span className="px-3 py-1 text-[10px] uppercase font-bold tracking-widest rounded-full bg-primary text-primary-foreground shadow">
                                    Flagship Project
                                </span>
                            </div>
                        </div>

                        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <span
                                        className="text-xs font-mono uppercase tracking-wider font-semibold"
                                        style={{ color: featuredProject.color }}
                                    >
                                        {featuredProject.category}
                                    </span>
                                </div>

                                <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                    {featuredProject.title}
                                </h3>

                                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                                    {featuredProject.description}
                                </p>

                                <ul className="grid sm:grid-cols-2 gap-x-4 gap-y-2 mb-5 text-xs sm:text-sm text-foreground/85">
                                    {featuredProject.highlights.map((point) => (
                                        <li key={point} className="flex items-start gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-1.5 mb-6">
                                    {featuredProject.technologies.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-2.5 py-1 text-[11px] font-semibold tracking-wide bg-primary/10 text-primary border border-primary/20 rounded-full"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border/25">
                                <button
                                    type="button"
                                    onClick={() => setIsCaseStudyOpen(true)}
                                    className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-foreground text-background hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm"
                                >
                                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                                    Read Case Study
                                </button>
                                <a
                                    href={featuredProject.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all shadow-sm"
                                >
                                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                                    Live App
                                </a>
                                <a
                                    href={featuredProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg glass hover:bg-secondary/60 text-foreground active:scale-95 transition-all border border-border"
                                >
                                    <Github className="w-4 h-4" aria-hidden="true" />
                                    Source Code
                                </a>
                            </div>
                        </div>
                    </div>
                </motion.article>

                {/* Tier 2: Core Engineering Projects */}
                <motion.div
                    variants={containerVariants}
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch"
                >
                    {secondaryProjects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            prefersReducedMotion={prefersReducedMotion}
                        />
                    ))}
                </motion.div>

                {/* Subtle Demoted Archive Note + GitHub Link */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25, duration: 0.5 }}
                    className="text-center mt-12 sm:mt-14 space-y-6"
                >
                    <p className="text-xs sm:text-sm text-muted-foreground">
                        Earlier static HTML/CSS/JS work:{" "}
                        <a
                            href="https://Mamoon-5G.github.io/MyPortfolio"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-foreground/80 hover:text-primary underline underline-offset-4 transition-colors"
                        >
                            View Portfolio v1 Archive
                        </a>
                    </p>

                    <div>
                        <motion.a
                            href="https://github.com/Mamoon-5G"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={prefersReducedMotion ? {} : { scale: 1.02 }}
                            whileTap={prefersReducedMotion ? {} : { scale: 0.98 }}
                            className="inline-block rounded-full"
                        >
                            <BorderButton as="span" className="rounded-full">
                                View All Repositories on GitHub
                                <ArrowUpRight className="w-5 h-5 ml-1" />
                            </BorderButton>
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            <WatchlyCaseStudyModal
                isOpen={isCaseStudyOpen}
                onClose={() => setIsCaseStudyOpen(false)}
                project={featuredProject}
            />
        </section>
    );
});

export default Projects;
