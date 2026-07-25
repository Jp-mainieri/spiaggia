"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Mouse } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollIndicator() {
  const [visible, setVisible] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("hero-section");
    const aboutEl = document.getElementById("about-section");
    const targets = [heroEl, aboutEl].filter(
      (el): el is HTMLElement => el !== null
    );

    const visibility = new Map<Element, boolean>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target, entry.isIntersecting);
        });
        setVisible([...visibility.values()].some(Boolean));
        setDark(aboutEl ? (visibility.get(aboutEl) ?? false) : false);
      },
      { threshold: 0.15 }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Mouse
              className={`w-7 h-7 transition-colors ${
                dark ? "text-black/70" : "text-white/80"
              }`}
              strokeWidth={1.5}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
