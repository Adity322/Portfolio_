"use client";
import { motion, useScroll, useSpring } from "framer-motion";

/* Thin line under the navbar that fills as the page is scrolled. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-[4.7rem] z-20 sm:top-[5.3rem]">
      <div className="mx-auto max-w-6xl px-3 sm:px-6">
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-fg/15">
          <motion.div style={{ scaleX }} className="h-full origin-left rounded-full bg-fg" />
        </div>
      </div>
    </div>
  );
}
