import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout, social } from "@/components/SiteLayout";
import { WhatsAppIcon, TrophyIcon } from "@/components/AnimatedIcons";
import { courses } from "@/data/courses";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "الكورسات | مستر علي مصطفى" },
      { name: "description", content: "كورسات اللغة الإنجليزية لجميع المراحل: ابتدائي، إعدادي، ثانوي، ومحادثة عامة." },
      { property: "og:title", content: "كورسات اللغة الإنجليزية | مستر علي مصطفى" },
      { property: "og:description", content: "اختر الكورس المناسب لمرحلتك وابدأ التعلم اليوم." },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <SiteLayout>
      <section className="relative bg-navy text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <div className="text-emerald-soft font-bold text-sm tracking-[0.3em] mb-3">COURSES</div>
          <h1 className="text-4xl lg:text-6xl font-black mb-5 leading-tight">كورسات متكاملة لكل المراحل</h1>
          <p className="text-white/75 text-lg leading-relaxed max-w-2xl mx-auto">
            اختر الكورس الذي يناسب مرحلتك الدراسية وابدأ رحلة إتقان اللغة الإنجليزية مع شرح احترافي ومتابعة مستمرة.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {courses.map((c, i) => (
            <motion.article
              key={c.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group bg-card rounded-3xl overflow-hidden border border-border hover:border-emerald hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col"
            >
              <Link to="/courses/$slug" params={{ slug: c.slug }} className="block relative overflow-hidden aspect-[16/10]">
                <img src={c.image} alt={c.title} loading="lazy" width={1280} height={800}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-emerald text-white text-xs font-extrabold shadow-lg">
                  {c.level}
                </div>
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-extrabold text-navy mb-2">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5 flex-1">{c.short}</p>
                <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground mb-4 border-t border-border pt-4">
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
                    {c.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M4 12h16M4 18h10"/></svg>
                    {c.lessons} درس
                  </span>
                </div>
                <Link to="/courses/$slug" params={{ slug: c.slug }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-navy text-white text-sm font-bold hover:bg-emerald transition-colors">
                  عرض التفاصيل
                  <svg viewBox="0 0 24 24" className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy text-white p-10 text-center">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-emerald/30 blur-3xl" />
            <TrophyIcon className="w-16 h-16 mx-auto text-emerald-soft mb-4" />
            <h2 className="text-2xl lg:text-3xl font-black mb-3">مش لاقي الكورس المناسب؟</h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">تواصل معنا مباشرة وهنرشحلك أفضل خطة تعليمية تناسب مستواك وأهدافك.</p>
            <a href={social.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald text-white font-bold hover:bg-emerald-soft transition-colors">
              <WhatsAppIcon className="w-5 h-5" /> تواصل عبر واتساب
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
