"use client";
import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Slider({ items, auto, stack }: { items: ReactNode[]; auto?: number; stack?: boolean }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), auto);
    return () => clearInterval(t);
  }, [auto, n]);
  const btn = "px-5 py-2 rounded-full bg-rosy-brown text-forest-green text-sm font-bold";
  return (
    <div>
      <div className={`relative ${stack ? "pb-8" : ""}`}>
        {stack && [2, 1].map((k) => <div key={k} className="absolute inset-0 rounded-3xl bg-midnight-green border border-beige/10" style={{ transform: `translateY(${k * 8}px) scale(${1 - k * 0.04})` }} />)}
        <AnimatePresence mode="wait">
          <motion.div key={i} className="relative rounded-3xl bg-[#FBE6DA] p-8 md:p-10" initial={{ opacity: 0, x: 80, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -80, rotate: -2 }}>
            {items[i]}
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center gap-3 mt-5">
        <button className={btn} onClick={() => go(-1)}>Previous</button>
        <button className={btn} onClick={() => go(1)}>Next</button>
        <span className="text-sm tabular-nums">{i + 1} / {n}</span>
      </div>
    </div>
  );
}
