"use client";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
export default function PageShell({ title, intro, children }: { title: string; intro: string; children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-6 lg:px-12 max-w-5xl w-full mx-auto">
        <motion.h1 className="text-5xl md:text-7xl font-serif font-black mb-4" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} transition={{ duration: 1 }}>{title}</motion.h1>
        <p className="text-lg mb-12">{intro}</p>
        {children}
      </main>
      <Footer />
    </>
  );
}
