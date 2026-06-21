import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout, phones, social } from "@/components/SiteLayout";
import {
  PenIcon, BookIcon, ChatIcon, CapIcon, GlobeIcon, MicIcon, TrophyIcon, HeadphoneIcon,
  WhatsAppIcon, YouTubeIcon, FacebookIcon, PhoneIcon,
} from "@/components/AnimatedIcons";
import teacherHero from "@/assets/teacher-hero.png.asset.json";
import teacherSit from "@/assets/teacher-sitting.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "مستر علي مصطفى | منصة تعليم اللغة الإنجليزية" },
      { name: "description", content: "منصة مستر علي مصطفى لتعليم اللغة الإنجليزية لجميع المراحل بأسلوب احترافي مبسط مع كورسات ومراجعات شاملة." },
      { property: "og:title", content: "مستر علي مصطفى | منصة تعليم اللغة الإنجليزية" },
      { property: "og:description", content: "تعلّم الإنجليزية مع مستر علي مصطفى — كورسات، مراجعات، وامتحانات لكل المراحل." },
    ],
  }),
  component: HomePage,
});

const features = [
  { Icon: BookIcon, title: "منهج متكامل", desc: "شرح شامل لكل أجزاء المنهج من القواعد إلى الكتابة." },
  { Icon: MicIcon, title: "تدريب على النطق", desc: "تمارين Speaking تفاعلية لتحسين النطق والثقة." },
  { Icon: PenIcon, title: "تدريبات وامتحانات", desc: "بنك أسئلة وامتحانات محاكية للنماذج الرسمية." },
  { Icon: HeadphoneIcon, title: "Listening عملي", desc: "ملفات صوتية ومقاطع لتطوير مهارة الاستماع." },
  { Icon: GlobeIcon, title: "محتوى أونلاين", desc: "ادرس في أي وقت ومن أي مكان بكل سهولة." },
  { Icon: TrophyIcon, title: "نتائج متميزة", desc: "آلاف الطلاب حققوا أعلى الدرجات بفضل المنصة." },
];

const stats = [
  { num: "+8000", label: "طالب وطالبة" },
  { num: "+250", label: "ساعة شرح" },
  { num: "+12", label: "سنة خبرة" },
  { num: "98%", label: "نسبة نجاح" },
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-hero-gradient text-white">
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ backgroundImage: "radial-gradient(circle at 20% 30%, var(--gold) 0%, transparent 35%), radial-gradient(circle at 80% 70%, oklch(0.5 0.1 265) 0%, transparent 40%)" }} />
        {/* grid pattern */}
        <div className="absolute inset-0 opacity-[0.07]"
          style={{ backgroundImage: "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-gold/30 text-gold text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              منصة تعليم اللغة الإنجليزية الأولى
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.15] mb-6">
              تعلّم الإنجليزية باحترافية مع
              <span className="block mt-2 bg-gold-gradient bg-clip-text text-transparent">مستر علي مصطفى</span>
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-xl">
              منهجية حديثة، شرح مبسّط، وتدريبات عملية تجعل تعلّم اللغة الإنجليزية رحلة ممتعة وفعّالة من أول كلمة حتى الإتقان.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/courses" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold-gradient text-navy-deep font-bold shadow-gold hover:scale-105 transition-transform">
                ابدأ التعلم الآن
                <svg viewBox="0 0 24 24" className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
              </Link>
              <a href={social.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border-2 border-white/30 text-white font-bold hover:bg-white/10 transition-colors">
                <WhatsAppIcon className="w-5 h-5" />
                قناة الواتساب
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mt-12 pt-8 border-t border-white/10">
              {stats.map(s => (
                <div key={s.label}>
                  <div className="text-2xl lg:text-3xl font-black text-gold">{s.num}</div>
                  <div className="text-xs lg:text-sm text-white/70 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Teacher with animated orbiting icons */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}
            className="relative aspect-square max-w-[520px] mx-auto w-full">
            {/* glow */}
            <div className="absolute inset-0 glow-ring" />
            {/* concentric rings */}
            <div className="absolute inset-4 rounded-full border border-gold/30" />
            <div className="absolute inset-12 rounded-full border border-gold/20" />

            {/* Orbit container */}
            <div className="absolute inset-0 animate-orbit">
              {/* place icons around the circle */}
              {[
                { Icon: BookIcon, deg: 0 },
                { Icon: PenIcon, deg: 60 },
                { Icon: ChatIcon, deg: 120 },
                { Icon: CapIcon, deg: 180 },
                { Icon: MicIcon, deg: 240 },
                { Icon: GlobeIcon, deg: 300 },
              ].map(({ Icon, deg }, i) => (
                <div key={i} className="absolute top-1/2 left-1/2 w-16 h-16 -mt-8 -ml-8"
                  style={{ transform: `rotate(${deg}deg) translateY(-46%) rotate(-${deg}deg)` }}>
                  <div className="w-full h-full rounded-2xl bg-white/95 text-navy shadow-navy flex items-center justify-center p-2.5"
                    style={{ animation: `float-y 4s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>
                    <Icon className="w-full h-full" />
                  </div>
                </div>
              ))}
            </div>

            {/* Blob frame behind teacher */}
            <div className="absolute inset-[8%] z-[5] pointer-events-none">
              <svg viewBox="0 0 200 200" className="w-full h-full animate-float" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="blobGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.82 0.14 85)" />
                    <stop offset="60%" stopColor="oklch(0.68 0.14 75)" />
                    <stop offset="100%" stopColor="oklch(0.45 0.1 70)" />
                  </linearGradient>
                  <linearGradient id="blobRing" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="oklch(0.9 0.14 85)" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="oklch(0.55 0.12 70)" stopOpacity="0.3" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#blobGrad)"
                  d="M48.8,-58.6C61.9,-47.4,70.4,-30.7,72.6,-13.4C74.8,4,70.6,22,60.9,35.5C51.1,49,35.7,58,18.7,64.2C1.7,70.4,-16.9,73.8,-32.5,67.7C-48.1,61.6,-60.7,46,-66.6,28.6C-72.4,11.1,-71.6,-8.2,-64.6,-24.4C-57.7,-40.6,-44.6,-53.6,-29.9,-63.5C-15.2,-73.4,1.2,-80.3,16.5,-77.7C31.8,-75,46,-69.7,48.8,-58.6Z"
                  transform="translate(100 100)"
                />
                <path
                  fill="none"
                  stroke="url(#blobRing)"
                  strokeWidth="0.8"
                  d="M48.8,-58.6C61.9,-47.4,70.4,-30.7,72.6,-13.4C74.8,4,70.6,22,60.9,35.5C51.1,49,35.7,58,18.7,64.2C1.7,70.4,-16.9,73.8,-32.5,67.7C-48.1,61.6,-60.7,46,-66.6,28.6C-72.4,11.1,-71.6,-8.2,-64.6,-24.4C-57.7,-40.6,-44.6,-53.6,-29.9,-63.5C-15.2,-73.4,1.2,-80.3,16.5,-77.7C31.8,-75,46,-69.7,48.8,-58.6Z"
                  transform="translate(100 100) scale(1.08)"
                />
              </svg>
            </div>

            {/* Teacher image */}
            <motion.img
              src={teacherHero.url}
              alt="مستر علي مصطفى"
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 m-auto w-[78%] h-[92%] object-contain object-bottom drop-shadow-[0_30px_40px_rgba(0,0,0,0.55)] z-10"
            />


            {/* floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="absolute bottom-6 -left-2 sm:left-0 bg-white rounded-2xl shadow-2xl px-4 py-3 flex items-center gap-3 z-20">
              <div className="w-10 h-10 rounded-full bg-gold-gradient flex items-center justify-center">
                <TrophyIcon className="w-7 h-7 text-navy-deep" />
              </div>
              <div className="text-right">
                <div className="text-navy font-extrabold text-sm">الأول على المستوى</div>
                <div className="text-xs text-muted-foreground">في تعليم الإنجليزية</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute top-10 -right-2 sm:right-0 bg-white rounded-2xl shadow-2xl px-4 py-3 z-20">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2 space-x-reverse">
                  {[1,2,3].map(i => <div key={i} className="w-7 h-7 rounded-full bg-gold-gradient border-2 border-white" />)}
                </div>
                <div className="text-right">
                  <div className="text-navy font-extrabold text-sm">+8000 طالب</div>
                  <div className="text-xs text-muted-foreground">انضموا للمنصة</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-gold font-bold text-sm tracking-widest mb-3">لماذا منصتنا</div>
            <h2 className="text-3xl lg:text-5xl font-black text-navy mb-4">كل ما تحتاجه لإتقان الإنجليزية</h2>
            <p className="text-muted-foreground text-lg">منهجية تعليمية متكاملة تجمع بين الشرح، التطبيق، والتقييم.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative bg-card rounded-3xl p-7 border border-border hover:border-gold transition-all hover:shadow-gold hover:-translate-y-1">
                <div className="w-16 h-16 rounded-2xl bg-navy/5 text-navy flex items-center justify-center mb-5 group-hover:bg-navy group-hover:text-white transition-colors p-3">
                  <f.Icon className="w-full h-full" />
                </div>
                <h3 className="text-xl font-extrabold text-navy mb-2">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHER SECTION — using sitting image */}
      <section className="py-20 lg:py-28 bg-gradient-to-bl from-muted to-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative">
            <div className="absolute -inset-6 bg-gold/10 rounded-[3rem] -rotate-3" />
            <div className="absolute -inset-3 bg-navy/5 rounded-[2.5rem] rotate-2" />
            <div className="relative bg-gradient-to-br from-white to-muted rounded-[2.5rem] overflow-hidden shadow-navy">
              <img src={teacherSit.url} alt="مستر علي مصطفى" className="w-full h-auto object-contain" />
            </div>
            <div className="absolute -bottom-6 right-6 bg-navy text-white rounded-2xl px-5 py-4 shadow-xl flex items-center gap-3">
              <CapIcon className="w-10 h-10 text-gold" />
              <div>
                <div className="font-extrabold text-base">معلم خبير</div>
                <div className="text-xs text-white/70">أكثر من 12 سنة تدريس</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <div className="text-gold font-bold text-sm tracking-widest mb-3">تعرّف على المعلم</div>
            <h2 className="text-3xl lg:text-5xl font-black text-navy leading-tight mb-6">
              معلّمك في رحلة إتقان <span className="text-gold">الإنجليزية</span>
            </h2>
            <p className="text-foreground/75 text-lg leading-relaxed mb-6">
              مستر علي مصطفى معلم لغة إنجليزية متخصص بخبرة تتجاوز اثني عشر عامًا في تدريس مختلف المراحل الدراسية،
              ساعد آلاف الطلاب على تجاوز صعوبات اللغة وتحقيق أعلى الدرجات بأسلوبه المبسّط الذي يجمع بين العمق الأكاديمي
              والمتعة في التعلم.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "خبرة طويلة في تدريس الثانوية العامة والمراحل الإعدادية.",
                "أسلوب شرح مبتكر يعتمد على التطبيق والتفاعل المستمر.",
                "مذكرات ومراجعات حصرية مصممة لتغطية المنهج بالكامل.",
                "متابعة مستمرة للطلاب والرد على استفساراتهم.",
              ].map(t => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1.5 w-5 h-5 rounded-md bg-gold-gradient flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-navy-deep" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  </span>
                  <span className="text-foreground/80">{t}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-navy text-white font-bold hover:bg-navy-deep transition-colors">
                المزيد عن المعلم
              </Link>
              <a href={social.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-navy/20 text-navy font-bold hover:border-gold hover:text-gold transition-colors">
                <YouTubeIcon className="w-5 h-5" />
                قناة اليوتيوب
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-hero-gradient text-white p-8 lg:p-14">
            <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-gold/20 blur-3xl" />
            <div className="absolute -bottom-20 -right-10 w-80 h-80 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-black mb-4">جاهز تبدأ رحلتك مع الإنجليزية؟</h2>
                <p className="text-white/80 text-lg leading-relaxed">
                  تواصل معنا الآن واحجز مكانك في الكورس القادم، أو انضم لقنوات التواصل لتصلك كل الجديد.
                </p>
              </div>
              <div className="space-y-3">
                {phones.map(p => (
                  <a key={p} href={`tel:${p}`} className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-white/10 border border-white/15 hover:bg-white/15 transition-colors" dir="ltr">
                    <span className="flex items-center gap-3"><PhoneIcon className="w-5 h-5 text-gold" /> <span className="font-bold tracking-wider">{p}</span></span>
                    <span className="text-gold text-sm font-semibold">اتصل</span>
                  </a>
                ))}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <a href={social.facebook} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-white/10 hover:bg-gold hover:text-navy-deep transition-colors">
                    <FacebookIcon className="w-6 h-6" /><span className="text-xs font-bold">فيسبوك</span>
                  </a>
                  <a href={social.youtube} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-white/10 hover:bg-gold hover:text-navy-deep transition-colors">
                    <YouTubeIcon className="w-6 h-6" /><span className="text-xs font-bold">يوتيوب</span>
                  </a>
                  <a href={social.whatsapp} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-white/10 hover:bg-gold hover:text-navy-deep transition-colors">
                    <WhatsAppIcon className="w-6 h-6" /><span className="text-xs font-bold">واتساب</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
