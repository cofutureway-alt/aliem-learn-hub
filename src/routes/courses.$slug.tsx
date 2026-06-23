import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout, social } from "@/components/SiteLayout";
import { WhatsAppIcon } from "@/components/AnimatedIcons";
import { getCourse, courses, type Course } from "@/data/courses";

export const Route = createFileRoute("/courses/$slug")({
  loader: ({ params }) => {
    const course = getCourse(params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.course;
    return {
      meta: c
        ? [
            { title: `${c.title} | مستر علي مصطفى` },
            { name: "description", content: c.short },
            { property: "og:title", content: c.title },
            { property: "og:description", content: c.short },
            { property: "og:image", content: c.image },
          ]
        : [{ title: "الكورس | مستر علي مصطفى" }],
    };
  },
  notFoundComponent: () => (
    <SiteLayout>
      <div className="max-w-3xl mx-auto px-5 py-32 text-center">
        <h1 className="text-3xl font-black text-navy mb-3">الكورس غير موجود</h1>
        <Link to="/courses" className="text-emerald font-bold hover:underline">عودة إلى الكورسات</Link>
      </div>
    </SiteLayout>
  ),
  component: CourseDetailPage,
});

function CourseDetailPage() {
  const { course } = Route.useLoaderData() as { course: Course };
  const related = courses.filter((c) => c.slug !== course.slug).slice(0, 3);

  return (
    <SiteLayout>
      <section className="relative bg-navy text-white pt-16 pb-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
          <nav className="text-sm text-white/60 mb-6 flex items-center gap-2">
            <Link to="/" className="hover:text-emerald-soft">الرئيسية</Link>
            <span>/</span>
            <Link to="/courses" className="hover:text-emerald-soft">الكورسات</Link>
            <span>/</span>
            <span className="text-white">{course.title}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-10 items-center">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald text-white text-xs font-extrabold mb-5">{course.level}</span>
              <h1 className="text-4xl lg:text-6xl font-black leading-tight mb-5">{course.title}</h1>
              <p className="text-white/80 text-lg leading-relaxed mb-7 max-w-xl">{course.long}</p>
              <div className="flex flex-wrap gap-3 mb-8">
                <div className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-semibold">
                  المدة: {course.duration}
                </div>
                <div className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-semibold">
                  عدد الدروس: {course.lessons}
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={social.whatsapp} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-emerald text-white font-bold hover:bg-emerald-soft transition-colors">
                  <WhatsAppIcon className="w-5 h-5" /> اشترك الآن
                </a>
                <Link to="/auth/signup"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white/10 border border-white/20 text-white font-bold hover:bg-white/20 transition-colors">
                  أنشئ حساب
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald/20 blur-3xl rounded-full" />
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img src={course.image} alt={course.title} width={1280} height={800} className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-[1.4fr_1fr] gap-12">
          <div>
            <div className="text-emerald font-bold text-sm tracking-[0.3em] mb-3">CURRICULUM</div>
            <h2 className="text-3xl lg:text-4xl font-black text-navy mb-8">محتوى الكورس</h2>
            <div className="space-y-4">
              {course.modules.map((m, i) => (
                <div key={m.title} className="bg-card rounded-2xl border border-border p-6 hover:border-emerald transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="shrink-0 w-12 h-12 rounded-xl bg-emerald/10 text-emerald flex items-center justify-center font-black text-lg">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-extrabold text-navy mb-3">{m.title}</h3>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {m.topics.map((t) => (
                          <li key={t} className="flex items-center gap-2 text-sm text-foreground/80">
                            <svg viewBox="0 0 24 24" className="w-4 h-4 text-emerald shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                            {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside>
            <div className="sticky top-28 bg-navy text-white rounded-3xl p-7">
              <h3 className="text-xl font-extrabold mb-5">ماذا ستحصل عليه؟</h3>
              <ul className="space-y-3 mb-7">
                {course.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-white/85">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-emerald-soft shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
                    <span className="text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
              <a href={social.whatsapp} target="_blank" rel="noreferrer"
                className="block w-full text-center px-6 py-3.5 rounded-full bg-emerald text-white font-bold hover:bg-emerald-soft transition-colors">
                احجز مكانك
              </a>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-24">
          <div className="max-w-7xl mx-auto px-5 lg:px-8">
            <h2 className="text-2xl font-black text-navy mb-7">كورسات أخرى قد تهمك</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((c) => (
                <Link key={c.slug} to="/courses/$slug" params={{ slug: c.slug }}
                  className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-emerald transition-colors">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={c.image} alt={c.title} loading="lazy" width={1280} height={800}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-emerald font-bold mb-1">{c.level}</div>
                    <h3 className="font-extrabold text-navy">{c.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
