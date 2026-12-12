import { memo, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

export const CustomCursor = memo(({ cursorXSpring, cursorYSpring }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isInteractive =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".cursor-pointer") ||
        target.closest(".cosmic-button");

      setIsHovering(Boolean(isInteractive));
    };

    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    return () => window.removeEventListener("mouseover", handleMouseOver);
  }, []);

  const handleMouseDown = useCallback(() => setIsClicking(true), []);
  const handleMouseUp = useCallback(() => setIsClicking(false), []);

  useEffect(() => {
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [handleMouseDown, handleMouseUp]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovering ? 1.8 : 1,
        }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <div
          className="w-10 h-10 rounded-full border absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-colors"
          style={{ borderColor: "var(--primary-color)", opacity: isHovering ? 0.75 : 0.5 }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          translateX: cursorXSpring,
          translateY: cursorYSpring,
        }}
        animate={{
          scale: isClicking ? 1.5 : isHovering ? 0 : 1,
        }}
        transition={{ duration: 0.1, ease: "easeOut" }}
      >
        <div
          className="w-2 h-2 rounded-full absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ backgroundColor: "var(--primary-color)" }}
        />
      </motion.div>
    </>
  );
});

export default CustomCursor;
