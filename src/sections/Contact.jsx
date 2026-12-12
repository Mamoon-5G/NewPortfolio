import { memo, useState, useCallback } from "react";
import { Mail, Linkedin, Github, Send, MessageCircle, MapPin, Clock, Copy, Check, AlertCircle, Info } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const CONTACT_EMAIL = "siddiquimamoon2004ms@gmail.com";
const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || "";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
    }
};

const contactInfo = [
    {
        icon: Mail,
        label: "Email",
        value: CONTACT_EMAIL,
        href: `mailto:${CONTACT_EMAIL}`,
        color: "#00d4ff",
        copyable: true,
    },
    {
        icon: Linkedin,
        label: "LinkedIn",
        value: "Mamoon Siddiqui",
        href: "https://www.linkedin.com/in/mamoon-siddiquii",
        color: "#0077b5",
    },
    {
        icon: Github,
        label: "GitHub",
        value: "Mamoon-5G",
        href: "https://github.com/Mamoon-5G",
        color: "#8b5cf6",
    },
    {
        icon: MapPin,
        label: "Location",
        value: "Mumbai, India",
        href: null,
        color: "#ec4899",
    },
    {
        icon: Clock,
        label: "Availability",
        value: "Open to Collaborations & Engineering Roles",
        href: null,
        color: "#10b981",
    },
];

const validateForm = ({ name, email, message }) => {
    const errors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
        errors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        errors.email = "Please enter a valid email address.";
    }
    if (trimmedMessage.length < 10) {
        errors.message = "Please enter a message of at least 10 characters.";
    }

    return errors;
};

export const Contact = memo(() => {
    const prefersReducedMotion = useReducedMotion();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [status, setStatus] = useState(null); // { type: 'success' | 'info' | 'error', text: string, draftedBody?: string }
    const [copiedEmail, setCopiedEmail] = useState(false);
    const [copiedDraft, setCopiedDraft] = useState(false);

    const handleChange = useCallback((e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
        setErrors((prev) => {
            if (!prev[name]) return prev;
            const next = { ...prev };
            delete next[name];
            return next;
        });
    }, []);

    const copyText = useCallback(async (text, onCopied) => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(text);
                onCopied(true);
                setTimeout(() => onCopied(false), 2500);
            } else {
                setStatus({
                    type: "error",
                    text: `Clipboard access is unavailable here. Please email ${CONTACT_EMAIL} directly.`
                });
            }
        } catch {
            setStatus({
                type: "error",
                text: `Unable to copy automatically. Please copy manually: ${CONTACT_EMAIL}`
            });
        }
    }, []);

    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        setStatus(null);

        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setStatus({
                type: "error",
                text: "Please fix the highlighted fields before submitting."
            });
            return;
        }

        const cleanName = formData.name.trim();
        const cleanEmail = formData.email.trim();
        const cleanMessage = formData.message.trim();

        if (CONTACT_ENDPOINT) {
            setIsSubmitting(true);
            try {
                const res = await fetch(CONTACT_ENDPOINT, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify({
                        name: cleanName,
                        email: cleanEmail,
                        message: cleanMessage
                    })
                });

                if (!res.ok) {
                    throw new Error(`Request failed with status ${res.status}`);
                }

                setFormData({ name: "", email: "", message: "" });
                setStatus({
                    type: "success",
                    text: "Your message was sent successfully. Thank you for reaching out!"
                });
            } catch {
                setStatus({
                    type: "error",
                    text: `Could not send through the form service right now. Please email ${CONTACT_EMAIL} directly.`
                });
            } finally {
                setIsSubmitting(false);
            }
            return;
        }

        // No backend endpoint configured: open native mail client cleanly and provide copy fallback
        const formattedBody = `Name: ${cleanName}\nEmail: ${cleanEmail}\n\nMessage:\n${cleanMessage}`;
        const mailtoLink = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Portfolio Contact from ${cleanName}`)}&body=${encodeURIComponent(formattedBody)}`;

        window.location.href = mailtoLink;
        setStatus({
            type: "info",
            text: `Opening your email client to send this message to ${CONTACT_EMAIL}. If no mail app opens, copy the email address or drafted message below.`,
            draftedBody: formattedBody
        });
    }, [formData]);

    return (
        <section id="contact" className="py-20 md:py-28 relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={containerVariants}
                    className="text-center mb-14 md:mb-16 mx-auto max-w-3xl"
                >
                    <motion.span variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-5">
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        Get in Touch
                    </motion.span>
                    <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-5">
                        Contact &amp; <span className="text-primary">Connect</span>
                    </motion.h2>
                    <motion.p variants={itemVariants} className="text-muted-foreground text-base md:text-lg">
                        Have a question, project idea, or role in mind? Reach out via email or connect on LinkedIn and GitHub.
                    </motion.p>
                </motion.div>

                <motion.div
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={containerVariants}
                    className="grid lg:grid-cols-2 gap-10 lg:gap-14 max-w-6xl mx-auto"
                >
                    <motion.div variants={itemVariants}>
                        <form onSubmit={handleSubmit} noValidate className="glass-card p-6 sm:p-8 rounded-2xl space-y-5">
                            {!CONTACT_ENDPOINT && (
                                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-secondary/70 border border-border/60 text-xs sm:text-sm text-muted-foreground">
                                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                                    <p>
                                        This static site prepares an email directly in your mail app rather than submitting to a backend server. You can also{" "}
                                        <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-4 font-medium">
                                            email me directly
                                        </a>
                                        .
                                    </p>
                                </div>
                            )}

                            <div className="space-y-2">
                                <label htmlFor="contact-name" className="block text-sm font-medium text-foreground">
                                    Name
                                </label>
                                <motion.div
                                    animate={{
                                        boxShadow: focusedField === "name" ? "0 0 0 2px color-mix(in srgb, var(--primary-color) 35%, transparent)" : "0 0 0 0 transparent"
                                    }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-xl"
                                >
                                    <input
                                        type="text"
                                        id="contact-name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("name")}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        aria-invalid={Boolean(errors.name)}
                                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                                        className="w-full px-4 py-3 glass rounded-xl border border-border focus:border-primary focus:outline-none transition-all duration-300 bg-surface/30 text-foreground placeholder:text-muted-foreground/60"
                                        placeholder="Your name"
                                    />
                                </motion.div>
                                {errors.name && (
                                    <p id="contact-name-error" role="alert" className="text-xs text-red-500 flex items-center gap-1.5">
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-email" className="block text-sm font-medium text-foreground">
                                    Email
                                </label>
                                <motion.div
                                    animate={{
                                        boxShadow: focusedField === "email" ? "0 0 0 2px color-mix(in srgb, var(--primary-color) 35%, transparent)" : "0 0 0 0 transparent"
                                    }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-xl"
                                >
                                    <input
                                        type="email"
                                        id="contact-email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("email")}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        aria-invalid={Boolean(errors.email)}
                                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                                        className="w-full px-4 py-3 glass rounded-xl border border-border focus:border-primary focus:outline-none transition-all duration-300 bg-surface/30 text-foreground placeholder:text-muted-foreground/60"
                                        placeholder="your.email@example.com"
                                    />
                                </motion.div>
                                {errors.email && (
                                    <p id="contact-email-error" role="alert" className="text-xs text-red-500 flex items-center gap-1.5">
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground">
                                    Message
                                </label>
                                <motion.div
                                    animate={{
                                        boxShadow: focusedField === "message" ? "0 0 0 2px color-mix(in srgb, var(--primary-color) 35%, transparent)" : "0 0 0 0 transparent"
                                    }}
                                    transition={{ duration: 0.2 }}
                                    className="rounded-xl"
                                >
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField("message")}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        rows="5"
                                        aria-invalid={Boolean(errors.message)}
                                        aria-describedby={errors.message ? "contact-message-error" : undefined}
                                        className="w-full px-4 py-3 glass rounded-xl border border-border focus:border-primary focus:outline-none transition-all duration-300 bg-surface/30 text-foreground placeholder:text-muted-foreground/60 resize-none"
                                        placeholder="Share a brief note about your project or question..."
                                    />
                                </motion.div>
                                {errors.message && (
                                    <p id="contact-message-error" role="alert" className="text-xs text-red-500 flex items-center gap-1.5">
                                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                        {errors.message}
                                    </p>
                                )}
                            </div>

                            <motion.button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full cosmic-button text-primary-foreground px-6 py-3.5 rounded-xl font-medium shadow-sm shadow-primary/15 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group disabled:opacity-70"
                                whileHover={prefersReducedMotion ? {} : { scale: 1.01 }}
                                whileTap={prefersReducedMotion ? {} : { scale: 0.99 }}
                            >
                                {isSubmitting ? (
                                    <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {CONTACT_ENDPOINT ? "Send Message" : "Compose Email"}
                                        <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                                    </>
                                )}
                            </motion.button>

                            {status && (
                                <div
                                    role={status.type === "error" ? "alert" : "status"}
                                    aria-live="polite"
                                    className={`p-4 rounded-xl border text-xs sm:text-sm space-y-3 ${
                                        status.type === "error"
                                            ? "bg-red-500/10 border-red-500/30 text-red-400"
                                            : status.type === "success"
                                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                            : "bg-primary/10 border-primary/25 text-foreground"
                                    }`}
                                >
                                    <p>{status.text}</p>
                                    {status.draftedBody && (
                                        <div className="flex flex-wrap gap-2">
                                            <button
                                                type="button"
                                                onClick={() => copyText(CONTACT_EMAIL, setCopiedEmail)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs font-medium text-foreground hover:border-primary/50 transition-colors cursor-pointer"
                                            >
                                                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                                {copiedEmail ? "Email Copied" : "Copy Email Address"}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => copyText(status.draftedBody, setCopiedDraft)}
                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-secondary border border-border text-xs font-medium text-foreground hover:border-primary/50 transition-colors cursor-pointer"
                                            >
                                                {copiedDraft ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                                                {copiedDraft ? "Message Copied" : "Copy Drafted Message"}
                                            </button>
                                        </div>
                                    )}
                                </div>
                            )}
                        </form>
                    </motion.div>

                    <motion.div variants={itemVariants} className="space-y-6 min-w-0">
                        <div>
                            <h3 className="text-2xl font-bold mb-3 text-foreground">Direct Contact</h3>
                            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base">
                                Email is the fastest way to reach me directly. You can also view my repositories or connect via LinkedIn.
                            </p>
                        </div>

                        <div className="space-y-3.5">
                            {contactInfo.map((item) => {
                                const Wrapper = item.href ? motion.a : motion.div;
                                const linkProps = item.href
                                    ? {
                                          href: item.href,
                                          target: item.href.startsWith("mailto:") ? undefined : "_blank",
                                          rel: item.href.startsWith("mailto:") ? undefined : "noopener noreferrer",
                                      }
                                    : {};

                                return (
                                    <div key={item.label} className="flex items-center gap-2">
                                        <Wrapper
                                            {...linkProps}
                                            className={`flex-1 flex items-center gap-4 glass-card p-4 group min-w-0 ${!item.href ? "cursor-default" : ""}`}
                                            whileHover={item.href && !prefersReducedMotion ? { scale: 1.01, x: 4 } : {}}
                                        >
                                            <div
                                                className="p-3 rounded-xl shrink-0"
                                                style={{ backgroundColor: `${item.color}15` }}
                                            >
                                                <item.icon className="w-5 h-5" style={{ color: item.color }} aria-hidden="true" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="text-xs text-muted-foreground">{item.label}</div>
                                                <div className="font-medium text-sm sm:text-base text-foreground group-hover:text-primary transition-colors truncate">
                                                    {item.value}
                                                </div>
                                            </div>
                                        </Wrapper>

                                        {item.copyable && (
                                            <button
                                                type="button"
                                                onClick={() => copyText(item.value, setCopiedEmail)}
                                                className="p-4 glass-card rounded-2xl text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
                                                aria-label="Copy email address"
                                                title="Copy email address"
                                            >
                                                {copiedEmail ? (
                                                    <Check className="w-5 h-5 text-emerald-500" />
                                                ) : (
                                                    <Copy className="w-5 h-5" />
                                                )}
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="glass-card p-6 text-center">
                            <p className="text-foreground font-semibold mb-1.5">
                                Open to Connecting
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Always happy to discuss software engineering, full-stack development, or applied AI projects.
                            </p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
});

export default Contact;
