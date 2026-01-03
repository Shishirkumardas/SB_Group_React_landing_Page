"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

const CONTENT = [
  {
    lang: "bn",
    lines: [
      "অর্থনৈতিক মুক্তি ও খাদ্য নিরাপত্তা",
      "আত্মনির্ভর ও সম্মানজনক জীবনযাত্রা",
      "SB Group",
    ],
  },
  {
    lang: "en",
    lines: [
      "Economic Freedom & Food Security",
      "Self-Reliance with Dignity",
      "SB Group",
    ],
  },
];

export default function AnimatedText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % CONTENT.length);
    }, 5000); // change language every 5 sec

    return () => clearInterval(interval);
  }, []);

  const content = CONTENT[index];

  return (
    <div className="relative min-h-[220px]">
      <AnimatePresence mode="wait">
        <motion.h1
          key={content.lang}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-[50px] leading-[1.25] font-bold text-white"
        >
          {content.lines.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: i * 0.15,
                duration: 0.8,
              }}
              className="block"
            >
              {line === "SB Group" ? (
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-400">
                  {line}
                </span>
              ) : (
                line
              )}
            </motion.div>
          ))}
        </motion.h1>
      </AnimatePresence>
    </div>
  );
}
