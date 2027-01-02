"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function LogoIntro() {
  const [done, setDone] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setDone(true);
    const q = (s: string) => root.current!.querySelector(s) as HTMLElement;
    const fly = (el: HTMLElement, target: Element | null | undefined) => () => {
      if (!target) return 0;
      const a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
      return { x: b.x + b.width / 2 - a.x - a.width / 2, y: b.y + b.height / 2 - a.y - a.height / 2, s: b.height / a.height };
    };
    const tl = gsap.timeline({ onComplete: () => setDone(true) });
    tl.from(q("img"), { scale: 0.6, opacity: 0, duration: 0.8, ease: "back.out(1.6)" })
      .from(q("b"), { y: 40, opacity: 0, duration: 0.6 }, "-=0.3")
      .add(() => {
        const img = document.querySelector("header img");
        [[q("img"), img], [q("b"), img?.nextElementSibling]].forEach(([el, t]) => {
          const p = fly(el as HTMLElement, t as Element)();
          if (p) gsap.to(el as HTMLElement, { x: p.x, y: p.y, scale: p.s, duration: 1, ease: "expo.inOut" });
        });
        gsap.to(root.current, { backgroundColor: "rgba(255,241,232,0)", duration: 0.6, delay: 0.5 });
      }, "+=0.4")
      .to({}, { duration: 1.1 });
    return () => { tl.kill(); };
  }, []);
  if (done) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-forest-green">
      <img src="/mark.png" alt="" className="w-56 mix-blend-multiply" />
      <b className="font-serif text-4xl tracking-[0.2em]">INSPIVIA</b>
    </div>
  );
}
