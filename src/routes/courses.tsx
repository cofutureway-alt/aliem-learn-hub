import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout, social } from "@/components/SiteLayout";
import { BookIcon, CapIcon, PenIcon, MicIcon, HeadphoneIcon, TrophyIcon, WhatsAppIcon } from "@/components/AnimatedIcons";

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

const courses = [
  { Icon: BookIcon, level: "المرحلة الإعدادية", title: "كورس Prep شامل", desc: "تأسيس قوي للقواعد والمفردات لطلاب الإعدادية مع تدريبات مستمرة.", color: "from-navy to-navy-deep" },
  { Icon: CapIcon, level: "الثانوية العامة", title: "كورس الثانوية العامة", desc: "شرح كامل لمنهج اللغة الإنجليزية للثانوية العامة مع مراجعات نهائية.", color: "from-navy to-navy-deep" },
  { Icon: PenIcon, level: "الصف الأول الثانوي", title: "First Secondary", desc: "تغطية شاملة لقواعد ومفردات الصف الأول الثانوي.", color: "from-navy to-navy-deep" },
  { Icon: PenIcon, level: "الصف الثاني الثانوي", title: "Second Secondary", desc: "كورس متكامل لطلاب الصف الثاني الثانوي مع تدريبات مكثفة.", color: "from-navy to-navy-deep" },
  { Icon: MicIcon, level: "كورس مهارات", title: "Speaking & Conversation", desc: "تدريب عملي على المحادثة وتحسين النطق والثقة في التحدث.", color: "from-navy to-navy-deep" },
  { Icon: HeadphoneIcon, level: "كورس مهارات", title: "Listening Practice", desc: "تدريبات استماع متدرجة لتطوير مهارة الـ Listening بسلاسة.", color: "from-navy to-navy-deep" },
];

function CoursesPage() {
  return (
    <SiteLayout>
      <section className="relative bg-hero-gradient text-white py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <div className="text-gold font-bold text-sm tracking-widest mb-3">الكورسات</div>
          <h1 className="text-4xl lg:text-6xl font-black mb-5">كورسات متكاملة لكل المراحل</h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-2xl mx-auto">
            اختر الكورس الذي يناسب مرحلتك الدراسية وابدأ رحلة إتقان اللغة الإنجليزية مع شرح احترافي ومتابعة مستمرة.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c, i) => (
            <motion.div key={c.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border hover:border-gold hover:shadow-gold hover:-translate-y-1 transition-all">
              <div className={`relative h-32 bg-gradient-to-br ${c.color} p-5 flex items-end`}>
                <div className="absolute top-4 left-4 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur p-3 text-white">
                  <c.Icon className="w-full h-full" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-gold/20 blur-2xl" />
                <span className="ms-auto px-3 py-1 rounded-full bg-gold text-navy-deep text-xs font-extrabold">{c.level}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-extrabold text-navy mb-2">{c.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-5">{c.desc}</p>
                <a href={social.whatsapp} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 text-navy font-bold hover:text-gold transition-colors">
                  اشترك الآن
                  <svg viewBox="0 0 24 24" className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-navy text-white p-10 text-center">
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-gold/20 blur-3xl" />
            <TrophyIcon className="w-16 h-16 mx-auto text-gold mb-4" />
            <h2 className="text-2xl lg:text-3xl font-black mb-3">مش لاقي الكورس المناسب؟</h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">تواصل معنا مباشرة وهنرشحلك أفضل خطة تعليمية تناسب مستواك وأهدافك.</p>
            <a href={social.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-navy-deep font-bold shadow-gold hover:scale-105 transition-transform">
              <WhatsAppIcon className="w-5 h-5" /> تواصل عبر واتساب
            </a>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
