import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "الشروط والأحكام | مستر علي مصطفى" },
      { name: "description", content: "الشروط والأحكام الخاصة باستخدام منصة مستر علي مصطفى التعليمية." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <div className="text-gold font-bold text-sm tracking-widest mb-3">الشروط والأحكام</div>
          <h1 className="text-4xl lg:text-5xl font-black">شروط استخدام المنصة</h1>
        </div>
      </section>
      <section className="py-16">
        <article className="max-w-3xl mx-auto px-5 lg:px-8 space-y-6 text-foreground/85 leading-relaxed">
          {sections.map((s, i) => (
            <div key={s.title} className="bg-card border border-border rounded-2xl p-6 lg:p-8">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-10 h-10 rounded-xl bg-navy text-white font-black flex items-center justify-center">{i + 1}</span>
                <h2 className="text-xl lg:text-2xl font-extrabold text-navy">{s.title}</h2>
              </div>
              <p>{s.body}</p>
            </div>
          ))}
        </article>
      </section>
    </SiteLayout>
  );
}

const sections = [
  { title: "قبول الشروط", body: "باستخدامك لمنصة مستر علي مصطفى فإنك توافق على الالتزام الكامل بهذه الشروط والأحكام. إذا كنت لا توافق على أي بند منها، يُرجى التوقف عن استخدام المنصة." },
  { title: "حقوق الملكية الفكرية", body: "جميع المحتويات المنشورة على المنصة من فيديوهات، مذكرات، أسئلة، وتصاميم هي ملكية حصرية لمستر علي مصطفى، ويُمنع نسخها أو إعادة نشرها أو بيعها دون إذن خطي مسبق." },
  { title: "حساب المستخدم", body: "يلتزم المستخدم بتقديم بيانات صحيحة عند التسجيل، وعدم مشاركة حسابه مع أي طرف آخر. تتحمل وحدك مسؤولية أي نشاط يتم عبر حسابك." },
  { title: "الاشتراك والدفع", body: "الاشتراك في الكورسات شخصي وغير قابل للتحويل. يتم تحديد قيمة كل كورس قبل الاشتراك، ولا يتم استرداد المبالغ المدفوعة بعد تفعيل الوصول للمحتوى." },
  { title: "السلوك المقبول", body: "يُمنع منعًا باتًا استخدام المنصة لأي نشاط مخالف للقانون أو للآداب العامة، كما يُمنع محاولة اختراق المنصة أو الإضرار بمحتواها." },
  { title: "تعديل الشروط", body: "تحتفظ المنصة بحق تعديل هذه الشروط في أي وقت، ويُعتبر استمرار استخدامك لها بعد التعديل موافقة ضمنية على الشروط الجديدة." },
  { title: "إخلاء المسؤولية", body: "تبذل المنصة أقصى جهد لتقديم محتوى دقيق ومستمر، ولكنها لا تتحمل المسؤولية عن أي انقطاع تقني خارج عن إرادتها." },
  { title: "التواصل", body: "لأي استفسار يخص الشروط والأحكام يمكنك التواصل معنا عبر أرقام الهاتف أو قنوات التواصل الرسمية المذكورة في الموقع." },
];
