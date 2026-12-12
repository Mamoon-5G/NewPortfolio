import { useEffect, useState, memo } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const NAME_STRING = "Mamoon Siddiqui";

export const LoadingScreen = memo(({ isDark }) => {
  const prefersReducedMotion = useReducedMotion();
  const [isLoading, setIsLoading] = useState(true);
  const [typedLength, setTypedLength] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      setTypedLength((prev) => {
        if (prev < NAME_STRING.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 45);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (typedLength >= NAME_STRING.length) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 280);

      return () => clearTimeout(timer);
    }
  }, [typedLength, prefersReducedMotion]);

  const currentText = NAME_STRING.slice(0, typedLength);
  const visible = isLoading && !prefersReducedMotion;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: "easeInOut" } }}
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-background pointer-events-none select-none px-4"
        >
          <div className="flex flex-col items-center gap-6 max-w-sm w-full">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative p-1 rounded-full bg-white shadow-2xl transition-all duration-300"
              style={{
                boxShadow: `0 0 0 3.5px var(--primary-color), 0 12px 30px -6px rgba(0, 0, 0, ${isDark ? 0.4 : 0.15})`,
              }}
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <img
                  src="/loader-avatar.png"
                  alt="Mamoon Siddiqui avatar"
                  className="w-full h-full object-cover object-top rounded-full bg-white"
                  loading="eager"
                  decoding="sync"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col items-center font-mono w-full text-center"
            >
              <div className="text-xs text-muted-foreground/80 tracking-wider flex items-center gap-1.5 mb-1.5">
                <span className="text-primary font-semibold">user@portfolio</span>
                <span className="opacity-60">:</span>
                <span className="text-blue-500 dark:text-blue-400">~</span>
                <span className="opacity-60">$ whoami</span>
              </div>

              <div className="inline-flex items-center justify-center text-xl md:text-2xl font-bold tracking-tight text-foreground min-h-[32px]">
                <span className="text-foreground">{currentText}</span>
                <span className="inline-block w-2.5 h-5 ml-1.5 bg-primary animate-pulse align-middle" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default LoadingScreen;
