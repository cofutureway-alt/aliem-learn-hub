import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteLayout } from "@/components/SiteLayout";
import { BookIcon, CapIcon, TrophyIcon, MicIcon } from "@/components/AnimatedIcons";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "من نحن | مستر علي مصطفى" },
      { name: "description", content: "تعرّف على منصة مستر علي مصطفى التعليمية ورسالتها في تدريس اللغة الإنجليزية." },
      { property: "og:title", content: "من نحن | مستر علي مصطفى" },
      { property: "og:description", content: "قصتنا ورسالتنا في تعليم اللغة الإنجليزية." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { Icon: BookIcon, title: "جودة المحتوى", desc: "محتوى تعليمي مدقّق ومنسّق وفق أحدث المناهج." },
  { Icon: CapIcon, title: "خبرة تربوية", desc: "سنوات من العطاء في تدريس اللغة الإنجليزية لكل المراحل." },
  { Icon: MicIcon, title: "تفاعل مستمر", desc: "قنوات تواصل دائمة للرد على استفسارات الطلاب." },
  { Icon: TrophyIcon, title: "نتائج مثبتة", desc: "آلاف الطلاب حققوا تفوقًا واضحًا في امتحاناتهم." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <section className="relative bg-hero-gradient text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--gold) 1px, transparent 1px), linear-gradient(90deg, var(--gold) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto px-5 lg:px-8 text-center">
          <div className="text-gold font-bold text-sm tracking-widest mb-3">من نحن</div>
          <h1 className="text-4xl lg:text-6xl font-black mb-6">منصة تعليمية بشغف وخبرة</h1>
          <p className="text-white/80 text-lg leading-relaxed max-w-3xl mx-auto">
            منصة مستر علي مصطفى هي بيت تعليمي متخصص في اللغة الإنجليزية، نهدف إلى تقديم تجربة تعلم متكاملة
            تجمع بين الشرح الاحترافي، التدريبات العملية، والمتابعة المستمرة لكل طالب.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm">
            <h2 className="text-2xl font-black text-navy mb-4">رسالتنا</h2>
            <p className="text-foreground/75 leading-relaxed">
              تمكين كل طالب عربي من إتقان اللغة الإنجليزية بثقة، عبر منهج علمي ممتع يكسر حاجز الخوف من اللغة
              ويبني مهارات حقيقية تخدمه في الدراسة والحياة العملية.
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="bg-card rounded-3xl p-8 border border-border shadow-sm">
            <h2 className="text-2xl font-black text-navy mb-4">رؤيتنا</h2>
            <p className="text-foreground/75 leading-relaxed">
              أن نصبح المرجع الأول في تعليم اللغة الإنجليزية باللغة العربية، عبر منصة رقمية متطورة تصل
              لكل طالب أينما كان وتمنحه أدوات النجاح والتميّز.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-navy">قيم نلتزم بها</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div key={v.title}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-card rounded-3xl p-6 border border-border hover:border-gold hover:shadow-gold transition-all">
                <div className="w-14 h-14 rounded-2xl bg-navy text-white flex items-center justify-center mb-4 p-2.5">
                  <v.Icon className="w-full h-full" />
                </div>
                <h3 className="font-extrabold text-navy mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
