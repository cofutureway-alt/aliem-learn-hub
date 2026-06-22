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
      { name: "description", content: "منصة مستر علي مصطفى لتعليم اللغة الإنجليزية لجميع المراحل بأسلوب احترافي ومبسط مع كورسات ومراجعات شاملة." },
      { property: "og:title", content: "مستر علي مصطفى | منصة تعليم اللغة الإنجليزية" },
      { property: "og:description", content: "تعلّم الإنجليزية مع مستر علي مصطفى — كورسات، مراجعات، وامتحانات لكل المراحل." },
    ],
  }),
  component: HomePage,
});

const features = [
  { Icon: BookIcon, title: "منهج متكامل", desc: "شرح شامل لكل أجزاء المنهج من القواعد إلى الكتابة والتعبير." },
  { Icon: MicIcon, title: "تدريب على النطق", desc: "تمارين Speaking تفاعلية لتحسين النطق وبناء الثقة." },
  { Icon: PenIcon, title: "تدريبات وامتحانات", desc: "بنك أسئلة وامتحانات محاكية للنماذج الرسمية." },
  { Icon: HeadphoneIcon, title: "Listening عملي", desc: "ملفات صوتية ومقاطع لتطوير مهارة الاستماع." },
  { Icon: GlobeIcon, title: "محتوى أونلاين", desc: "ادرس في أي وقت ومن أي مكان بكل سهولة." },
  { Icon: TrophyIcon, title: "نتائج متميزة", desc: "آلاف الطلاب حققوا أعلى الدرجات بفضل المنصة." },
];

const stats = [
  { num: "8000+", label: "طالب وطالبة" },
  { num: "250+", label: "ساعة شرح" },
  { num: "12+", label: "سنة خبرة" },
  { num: "98%", label: "نسبة نجاح" },
];

const marqueeWords = [
  "Grammar", "Listening", "Speaking", "Writing", "Reading", "Vocabulary",
  "IGCSE", "Thanaweya", "Pronunciation", "Translation",
];

function HomePage() {
  return (
    <SiteLayout>
      {/* HERO — editorial split */}
      <section className="relative overflow-hidden bg-navy text-cream">
        <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none" />
        <div
          className="absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full opacity-30 blur-3xl animate-soft-pulse"
          style={{ background: "radial-gradient(circle, var(--emerald-soft) 0%, transparent 70%)" }}
        />

        <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-14 lg:pt-20 pb-16 lg:pb-24">
          {/* Eyebrow row */}
          <div className="flex items-center justify-between flex-wrap gap-4 mb-10 lg:mb-14">
            <div className="inline-flex items-center gap-3 text-xs lg:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald opacity-60 animate-ping" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-soft" />
              </span>
              <span className="text-cream/70 tracking-wider uppercase font-display">Est. 2013 — English Academy</span>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-cream/60">
              <span className="font-display tracking-widest">001 / EN</span>
              <span className="w-8 h-px bg-cream/30" />
              <span>منصة تعليمية متكاملة</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left — typography */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <h1 className="font-arabic text-[2.6rem] sm:text-6xl lg:text-[5.25rem] font-black leading-[1.05] tracking-tight">
                <span className="block">اللغة الإنجليزية</span>
                <span className="block mt-2">
                  <span className="relative inline-block">
                    <span className="relative z-10">بأسلوب</span>
                    <span className="absolute inset-x-0 bottom-1 h-3 lg:h-4 bg-emerald/40 -z-0 rounded-sm" />
                  </span>{" "}
                  <span className="italic font-display text-emerald-soft">مختلف</span>
                </span>
              </h1>

              <div className="mt-8 flex items-start gap-4 max-w-xl">
                <span className="hidden sm:block mt-2 w-10 h-px bg-emerald-soft shrink-0" />
                <p className="text-base lg:text-lg text-cream/75 leading-relaxed">
                  منصة مستر <strong className="text-cream font-bold">علي مصطفى</strong> — منهج علمي مبسّط،
                  تدريبات حقيقية، ومتابعة فردية تنقل الطالب من مستوى إلى آخر بثقة.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <Link
                  to="/courses"
                  className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-emerald-gradient text-cream font-bold shadow-emerald hover:gap-4 transition-all"
                >
                  <span>استكشف الكورسات</span>
                  <svg viewBox="0 0 24 24" className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
                <a
                  href={social.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full border border-cream/25 text-cream font-bold hover:bg-cream/5 transition-colors"
                >
                  <WhatsAppIcon className="w-5 h-5 text-emerald-soft" />
                  انضم لقناتنا
                </a>
              </div>
            </motion.div>

            {/* Right — teacher card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-5 order-1 lg:order-2 relative"
            >
              <div className="relative aspect-[4/5] w-full max-w-sm mx-auto">
                {/* Index card frame */}
                <div className="absolute inset-0 rounded-[2rem] border border-cream/15" />
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-b from-emerald/10 via-transparent to-navy-deep" />

                {/* Corner markers */}
                {[
                  "top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3",
                ].map(pos => (
                  <span key={pos} className={`absolute ${pos} w-3 h-3 border-t border-r border-emerald-soft/60`}
                    style={{
                      transform:
                        pos.includes("top") && pos.includes("right") ? "rotate(0deg)" :
                        pos.includes("top") && pos.includes("left") ? "rotate(-90deg)" :
                        pos.includes("bottom") && pos.includes("right") ? "rotate(90deg)" :
                        "rotate(180deg)",
                    }}
                  />
                ))}

                {/* Photo area */}
                <div className="absolute inset-x-4 top-4 bottom-16 rounded-[1.5rem] overflow-hidden bg-gradient-to-br from-emerald/25 to-navy">
                  <div className="absolute inset-0 opacity-40"
                    style={{ background: "radial-gradient(ellipse at 50% 80%, var(--emerald-soft) 0%, transparent 60%)" }} />
                  <img
                    src={teacherHero.url}
                    alt="مستر علي مصطفى"
                    className="absolute inset-0 w-full h-full object-contain object-bottom drop-shadow-[0_25px_30px_rgba(0,0,0,0.5)]"
                  />
                  {/* small floating tag */}
                  <div className="absolute top-4 right-4 bg-cream/95 text-navy text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider font-display">
                    MR. ALI
                  </div>
                </div>

                {/* Caption strip */}
                <div className="absolute inset-x-4 bottom-4 h-12 rounded-xl bg-cream text-navy flex items-center justify-between px-4">
                  <div className="leading-tight">
                    <div className="text-[10px] font-display tracking-widest text-emerald uppercase">English Coach</div>
                    <div className="text-sm font-extrabold">علي مصطفى</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map(i => (
                      <svg key={i} viewBox="0 0 24 24" className="w-3 h-3 fill-emerald"><path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7z" /></svg>
                    ))}
                  </div>
                </div>
              </div>

              {/* floating sticker note */}
              <motion.div
                initial={{ opacity: 0, rotate: -8, y: 20 }}
                animate={{ opacity: 1, rotate: -6, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="hidden md:flex absolute -bottom-6 -right-4 lg:-right-10 bg-cream text-navy rounded-2xl px-4 py-3 shadow-2xl items-center gap-3 max-w-[200px]"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-gradient flex items-center justify-center p-2 text-cream">
                  <TrophyIcon className="w-full h-full" />
                </div>
                <div className="leading-tight">
                  <div className="text-[10px] font-display tracking-widest text-emerald">RESULTS</div>
                  <div className="text-sm font-extrabold">+8000 طالب نجحوا</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats bar */}
          <div className="mt-14 lg:mt-20 pt-8 border-t border-cream/10 grid grid-cols-2 lg:grid-cols-4 gap-y-6">
            {stats.map((s, i) => (
              <div key={s.label} className={`px-2 lg:px-6 ${i !== 0 ? "lg:border-r lg:border-cream/10" : ""}`}>
                <div className="display-num text-3xl lg:text-4xl font-bold text-emerald-soft">{s.num}</div>
                <div className="text-xs lg:text-sm text-cream/65 mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee */}
        <div className="relative border-t border-cream/10 py-5 overflow-hidden">
          <div className="flex gap-12 whitespace-nowrap animate-marquee w-max">
            {[...marqueeWords, ...marqueeWords].map((w, i) => (
              <span key={i} className="flex items-center gap-12 text-cream/40 font-display text-lg tracking-widest uppercase">
                {w}
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald" />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-emerald font-display text-xs tracking-widest uppercase mb-4">
                <span className="w-8 h-px bg-emerald" /> Why us · لماذا نحن
              </div>
              <h2 className="font-arabic text-3xl lg:text-5xl font-black text-navy leading-tight">
                كل ما يحتاجه الطالب لإتقان <span className="italic font-display text-emerald">English</span> في مكان واحد.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-muted-foreground text-base lg:text-lg leading-relaxed">
                لا نقدّم مجرد فيديوهات. نبني منظومة كاملة تشمل الشرح، التطبيق، التدريب، والمتابعة لتأخذ الطالب
                من نقطة البداية حتى أعلى مستويات الإتقان.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden border border-border">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="group relative bg-card p-8 hover:bg-navy transition-colors duration-500"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-xl bg-navy/5 group-hover:bg-emerald/20 text-navy group-hover:text-emerald-soft transition-colors flex items-center justify-center p-3">
                    <f.Icon className="w-full h-full" />
                  </div>
                  <span className="font-display text-xs tracking-widest text-muted-foreground group-hover:text-cream/50 transition-colors">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-navy group-hover:text-cream transition-colors mb-2">
                  {f.title}
                </h3>
                <p className="text-muted-foreground group-hover:text-cream/70 transition-colors leading-relaxed text-sm">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHER SECTION */}
      <section className="py-20 lg:py-28 bg-muted/40">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-[2.5rem] border border-emerald/30 -rotate-2" />
              <div className="relative rounded-[2rem] overflow-hidden bg-gradient-to-br from-navy to-emerald shadow-navy">
                <img src={teacherSit.url} alt="مستر علي مصطفى" className="w-full h-auto object-contain" />
              </div>
              <div className="absolute -bottom-5 left-4 bg-cream text-navy rounded-2xl px-5 py-3.5 shadow-xl flex items-center gap-3">
                <CapIcon className="w-9 h-9 text-emerald" />
                <div className="leading-tight">
                  <div className="font-extrabold text-sm">معلم خبير</div>
                  <div className="text-xs text-muted-foreground">+12 سنة تدريس</div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="flex items-center gap-3 text-emerald font-display text-xs tracking-widest uppercase mb-4">
              <span className="w-8 h-px bg-emerald" /> About the teacher
            </div>
            <h2 className="font-arabic text-3xl lg:text-5xl font-black text-navy leading-tight mb-6">
              معلّمك في رحلة إتقان <span className="italic font-display text-emerald">الإنجليزية</span>
            </h2>
            <p className="text-foreground/75 text-base lg:text-lg leading-relaxed mb-8">
              مستر علي مصطفى معلم لغة إنجليزية متخصص بخبرة تتجاوز اثني عشر عامًا في تدريس مختلف المراحل،
              ساعد آلاف الطلاب على تجاوز صعوبات اللغة وتحقيق أعلى الدرجات بأسلوب يجمع بين العمق الأكاديمي والمتعة في التعلم.
            </p>
            <ul className="space-y-4 mb-9">
              {[
                "خبرة طويلة في تدريس الثانوية العامة والمراحل الإعدادية.",
                "أسلوب شرح مبتكر يعتمد على التطبيق والتفاعل المستمر.",
                "مذكرات ومراجعات حصرية تغطّي المنهج بالكامل.",
                "متابعة فردية ورد على استفسارات الطلاب باستمرار.",
              ].map((t, i) => (
                <li key={t} className="flex items-start gap-4 group">
                  <span className="font-display text-xs text-emerald mt-1 tracking-widest">0{i + 1}</span>
                  <span className="text-foreground/85 border-b border-border group-hover:border-emerald pb-3 flex-1 transition-colors">{t}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-navy text-cream font-bold hover:bg-navy-deep transition-colors">
                المزيد عن المعلم
              </Link>
              <a href={social.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-navy/15 text-navy font-bold hover:border-emerald hover:text-emerald transition-colors">
                <YouTubeIcon className="w-5 h-5" />
                قناة اليوتيوب
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-navy text-cream p-8 lg:p-14">
            <div className="absolute inset-0 bg-grain opacity-15" />
            <div
              className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full opacity-30 blur-3xl"
              style={{ background: "radial-gradient(circle, var(--emerald-soft) 0%, transparent 70%)" }}
            />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-center gap-3 text-emerald-soft font-display text-xs tracking-widest uppercase mb-4">
                  <span className="w-8 h-px bg-emerald-soft" /> Get in touch
                </div>
                <h2 className="font-arabic text-3xl lg:text-4xl font-black mb-4">جاهز تبدأ رحلتك مع الإنجليزية؟</h2>
                <p className="text-cream/75 text-base lg:text-lg leading-relaxed">
                  تواصل معنا الآن واحجز مكانك في الكورس القادم، أو انضم لقنوات التواصل لتصلك كل الجديد أولًا بأول.
                </p>
              </div>
              <div className="space-y-3">
                {phones.map(p => (
                  <a key={p} href={`tel:${p}`} className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl bg-cream/5 border border-cream/10 hover:border-emerald/50 hover:bg-cream/10 transition-all" dir="ltr">
                    <span className="flex items-center gap-3"><PhoneIcon className="w-5 h-5 text-emerald-soft" /> <span className="font-bold tracking-wider font-display">{p}</span></span>
                    <span className="text-emerald-soft text-sm font-semibold">اتصل</span>
                  </a>
                ))}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  <a href={social.facebook} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-cream/5 border border-cream/10 hover:bg-emerald hover:border-emerald transition-colors">
                    <FacebookIcon className="w-6 h-6" /><span className="text-xs font-bold">فيسبوك</span>
                  </a>
                  <a href={social.youtube} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-cream/5 border border-cream/10 hover:bg-emerald hover:border-emerald transition-colors">
                    <YouTubeIcon className="w-6 h-6" /><span className="text-xs font-bold">يوتيوب</span>
                  </a>
                  <a href={social.whatsapp} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-2 py-4 rounded-2xl bg-cream/5 border border-cream/10 hover:bg-emerald hover:border-emerald transition-colors">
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
