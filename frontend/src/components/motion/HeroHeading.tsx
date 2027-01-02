"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const SLIDES = [["Don't Just Learn.", "Build With Direction."], ["Lead With Knowledge.", "Reach For More."]];
const TYPED = "Roadmaps, mentors and real projects.";

export default function HeroHeading() {
  const [s, setS] = useState(0), [c, setC] = useState(0);
  useEffect(() => { const t = setInterval(() => setS((v) => 1 - v), 6000); return () => clearInterval(t); }, []);
  useEffect(() => { const t = setTimeout(() => setC((v) => (v > TYPED.length + 30 ? 0 : v + 1)), 60); return () => clearTimeout(t); }, [c]);
  return (
    <>
      <h1 key={s} className="text-4xl sm:text-6xl md:text-7xl font-serif font-black leading-[1.08] mb-4 min-h-[3.3em]">
        {SLIDES[s].map((line, l) => (
          <span key={line} className={`block ${l ? "italic font-normal text-rosy-brown" : ""}`}>
            {line.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden align-top pb-1 mr-[0.25em]">
                <motion.span className="inline-block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: l * 0.3 + i * 0.12, duration: 0.7 }}>{w}</motion.span>
              </span>
            ))}
          </span>
        ))}
      </h1>
      <p className="font-serif italic text-lg text-moss-green mb-4 min-h-[1.8em]">{TYPED.slice(0, c)}|</p>
    </>
  );
}
