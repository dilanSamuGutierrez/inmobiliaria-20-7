"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Lenis from "lenis";
import Dock from "@/components/Dock";

export default function Marco({ children }: { children: React.ReactNode }) {
  const [entrando, setEntrando] = useState(true);
  const { scrollYProgress } = useScroll();
  const barra = useSpring(scrollYProgress, { stiffness: 150, damping: 28, mass: 0.3 });

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setEntrando(false), 1250);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: barra }}
        className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-acero"
      />
      {children}
      <Dock />

      <AnimatePresence>
        {entrando && (
          <motion.div
            key="entrada"
            className="fixed inset-0 z-[95] grid place-items-center bg-lienzo"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ opacity: 0, letterSpacing: "0.4em" }}
              animate={{ opacity: 1, letterSpacing: "0.02em" }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <p className="text-[26px] font-semibold text-tinta md:text-[34px]">Vega Turia</p>
              <p className="mt-2 font-serif text-[13px] italic text-niebla">València · desde 2011</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
