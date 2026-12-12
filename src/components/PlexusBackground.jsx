import { useEffect, useRef, memo } from "react";

/**
 * PlexusBackground - Optimized Interactive Network Plexus with Subtle Code/Data Streams
 * - Respects prefers-reduced-motion (renders static frame only)
 * - Adapts particle/stream density on resize and skips expensive canvas shadows on mobile
 */
export const PlexusBackground = memo(({ isDark, activeThemeColor }) => {
  const canvasRef = useRef(null);

  const primaryRGB = activeThemeColor?.rgb || (isDark ? "244, 63, 94" : "16, 185, 129");
  const secondaryRGB = activeThemeColor?.secondaryRgb || (isDark ? "251, 113, 133" : "5, 150, 105");
  const codeStreamRGB = isDark ? "34, 197, 94" : "16, 185, 129";

  const colorRef = useRef({ primaryRGB, secondaryRGB, codeStreamRGB, isDark });

  useEffect(() => {
    colorRef.current = { primaryRGB, secondaryRGB, codeStreamRGB, isDark };
  }, [primaryRGB, secondaryRGB, codeStreamRGB, isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let prefersReducedMotion = motionQuery.matches;

    let animationFrameId = null;
    let resizeTimeoutId = null;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: null,
      y: null,
      radius: 140,
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    const codeSnippets = [
      "01001010",
      "const { sys } = node;",
      "0x7F4A",
      "async () => await fetch()",
      "01101101",
      "git commit -m 'feat'",
      "<Layout active={true} />",
      "return Promise.resolve()",
      "System.init()",
      "0xFFE2",
      "new Worker()",
      "import { motion }",
      "10110001",
      "transform: scaleX(1)",
      "0x00A4B",
      "export default",
      "const [state, set] = useState()",
      "11010100",
      "grid-template-columns",
      "flex: 1 1 auto",
      "0x4C89",
      "key={index}",
      "01110010",
      "border-radius: 9999px",
    ];

    let isMobile = width < 768;
    let particleCount = isMobile ? 18 : 54;
    let streamCount = isMobile ? 5 : 12;
    let connectionDistance = isMobile ? 85 : 125;

    const createStream = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vy: Math.random() * 0.35 + 0.15,
      text: codeSnippets[Math.floor(Math.random() * codeSnippets.length)],
      opacity: Math.random() * 0.04 + 0.05,
      fontSize: Math.floor(Math.random() * 3) + 11,
      updateInterval: Math.floor(Math.random() * 200) + 100,
      timer: 0,
    });

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 1.8 + 1.4,
      isSecondary: Math.random() < 0.35,
    });

    let particles = [];
    let streams = [];

    function initElements() {
      isMobile = width < 768;
      particleCount = isMobile ? 18 : 54;
      streamCount = isMobile ? 5 : 12;
      connectionDistance = isMobile ? 85 : 125;

      particles = Array.from({ length: particleCount }, createParticle);
      streams = Array.from({ length: streamCount }, createStream);
    }

    initElements();

    const drawFrame = (shouldUpdate) => {
      ctx.clearRect(0, 0, width, height);

      const activePrimaryRGB = colorRef.current.primaryRGB;
      const activeSecondaryRGB = colorRef.current.secondaryRGB;
      const activeStreamRGB = colorRef.current.codeStreamRGB;
      const darkTheme = colorRef.current.isDark;

      for (let i = 0; i < streams.length; i++) {
        const s = streams[i];
        if (shouldUpdate) {
          s.y += s.vy;
          if (s.y > height + 50) {
            s.y = -30;
            s.x = Math.random() * width;
            s.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
          }
          s.timer++;
          if (s.timer > s.updateInterval) {
            s.timer = 0;
            if (Math.random() > 0.6) {
              s.text = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
            }
          }
        }
        ctx.font = `${s.fontSize}px "JetBrains Mono", monospace`;
        ctx.fillStyle = `rgba(${activeStreamRGB}, ${s.opacity})`;
        ctx.fillText(s.text, s.x, s.y);
      }

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * (darkTheme ? 0.28 : 0.22);
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(${activePrimaryRGB}, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (shouldUpdate && mouse.x !== null && mouse.y !== null && !isMobile) {
        for (let i = 0; i < particles.length; i++) {
          const dx = mouse.x - particles[i].x;
          const dy = mouse.y - particles[i].y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * (darkTheme ? 0.35 : 0.25);
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(particles[i].x, particles[i].y);
            ctx.strokeStyle = `rgba(${activePrimaryRGB}, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (shouldUpdate) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < 0 || p.x > width) p.vx = -p.vx;
          if (p.y < 0 || p.y > height) p.vy = -p.vy;

          if (!isMobile && mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy);

            if (dist > 0 && dist < mouse.radius) {
              const force = (mouse.radius - dist) / mouse.radius;
              p.x -= (dx / dist) * force * 0.6;
              p.y -= (dy / dist) * force * 0.6;
            }
          }
        }

        const currentRGB = p.isSecondary ? activeSecondaryRGB : activePrimaryRGB;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${currentRGB}, 0.88)`;
        if (!isMobile && darkTheme) {
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${currentRGB}, 0.5)`;
        }
        ctx.fill();
        if (!isMobile && darkTheme) {
          ctx.shadowBlur = 0;
        }
      }
    };

    let isRunning = !prefersReducedMotion;

    const animate = () => {
      if (!isRunning) return;
      drawFrame(true);
      animationFrameId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      animate();
    }

    const handleResize = () => {
      clearTimeout(resizeTimeoutId);
      resizeTimeoutId = setTimeout(() => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initElements();
        if (prefersReducedMotion) {
          drawFrame(false);
        }
      }, 150);
    };

    window.addEventListener("resize", handleResize, { passive: true });

    const handleVisibilityChange = () => {
      if (prefersReducedMotion) return;
      if (document.hidden) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
      } else if (!isRunning) {
        isRunning = true;
        animate();
      }
    };

    const handleMotionChange = (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        isRunning = false;
        cancelAnimationFrame(animationFrameId);
        drawFrame(false);
      } else if (!document.hidden && !isRunning) {
        isRunning = true;
        animate();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      isRunning = false;
      clearTimeout(resizeTimeoutId);
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      style={{
        backgroundColor: isDark ? "#050816" : "var(--bg)",
      }}
    >
      {/* Ambient Cosmic Glows */}
      <div
        className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] md:w-[700px] md:h-[700px] rounded-full blur-[140px] opacity-25 dark:opacity-20 pointer-events-none transition-all duration-500"
        style={{
          background: isDark
            ? `radial-gradient(circle, ${activeThemeColor?.hex || "#f43f5e"} 0%, #6366f1 50%, transparent 70%)`
            : `radial-gradient(circle, ${activeThemeColor?.hex || "#10b981"} 0%, #e2e8f0 50%, transparent 70%)`,
        }}
      />
      <div
        className="absolute bottom-[-10%] right-[15%] w-[450px] h-[450px] md:w-[650px] md:h-[650px] rounded-full blur-[140px] opacity-20 dark:opacity-15 pointer-events-none transition-all duration-500"
        style={{
          background: isDark
            ? "radial-gradient(circle, #3b82f6 0%, transparent 70%)"
            : "radial-gradient(circle, #f1f5f9 0%, transparent 70%)",
        }}
      />

      {/* Subtle Base Vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 90% 70% at 50% 40%, transparent 55%, rgba(5, 8, 22, 0.4) 85%, #050816 100%)"
            : "radial-gradient(ellipse 90% 70% at 50% 40%, transparent 55%, rgba(250, 250, 250, 0.3) 85%, #fafafa 100%)",
        }}
      />

      {/* Simple Static Grid Lines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-100 dark:opacity-35"
        style={{
          backgroundImage: isDark
            ? `linear-gradient(to right, rgba(255, 255, 255, 0.09) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(255, 255, 255, 0.09) 1px, transparent 1px)`
            : `linear-gradient(to right, rgba(15, 23, 42, 0.11) 1px, transparent 1px),
               linear-gradient(to bottom, rgba(15, 23, 42, 0.11) 1px, transparent 1px)`,
          backgroundSize: "55px 55px",
        }}
      />

      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-10"
      />
    </div>
  );
});

export default PlexusBackground;
