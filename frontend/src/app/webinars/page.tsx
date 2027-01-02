import Link from "next/link";
import PageShell from "@/components/layout/PageShell";

const ONE_ON_ONE = [
  { title: "1-on-1 Mentor Call", text: "Apne doubts aur next steps par mentor se seedhi baat.", img: "call.jpg" },
  { title: "1-on-1 Session", text: "Project, resume ya career roadmap par personal guidance.", img: "session.jpg" },
  { title: "1-on-1 Mock Interview", text: "Real interview jaisa practice round aur feedback.", img: "mock.jpg" },
  { title: "1-on-1 Interview Practice", text: "Common questions aur jawab dene ka tareeka practice karein.", img: "practice.jpg" },
];

export default function Webinars() {
  return (
    <PageShell title="Webinars" intro="1-on-1 mentor support for students.">
      <div className="grid gap-8 sm:grid-cols-2">
        {ONE_ON_ONE.map((s) => (
          <article key={s.title} className="rounded-3xl overflow-hidden bg-[#FBE6DA] hover:-translate-y-2 hover:shadow-xl transition">
            <div
              role="img"
              aria-label={s.title}
              className="h-52 bg-cover bg-center"
              style={{ backgroundImage: `url(/webinars/${s.img}), linear-gradient(135deg, #E86C34, #4a2016)` }}
            />
            <div className="p-6 space-y-3">
              <h3 className="text-2xl font-serif font-bold">{s.title}</h3>
              <p>{s.text}</p>
              <Link href="/contact" className="inline-block px-6 py-3 rounded-full bg-beige text-forest-green font-bold text-sm">Book Now</Link>
            </div>
          </article>
        ))}
      </div>
    </PageShell>
  );
}