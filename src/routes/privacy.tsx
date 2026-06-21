import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "سياسة الخصوصية | مستر علي مصطفى" },
      { name: "description", content: "سياسة الخصوصية الخاصة بمنصة مستر علي مصطفى التعليمية." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <SiteLayout>
      <section className="bg-hero-gradient text-white py-20">
        <div className="max-w-4xl mx-auto px-5 lg:px-8 text-center">
          <div className="text-gold font-bold text-sm tracking-widest mb-3">سياسة الخصوصية</div>
          <h1 className="text-4xl lg:text-5xl font-black">خصوصيتك أمانة لدينا</h1>
        </div>
      </section>
      <section className="py-16">
        <article className="max-w-3xl mx-auto px-5 lg:px-8 prose-policy space-y-8 text-foreground/85 leading-relaxed">
          <Block n="1" title="مقدمة">
            تحرص منصة مستر علي مصطفى التعليمية على حماية خصوصية مستخدميها وضمان سرية بياناتهم الشخصية. توضح هذه
            السياسة كيفية جمع المعلومات واستخدامها وحمايتها عند استخدامك لخدمات المنصة.
          </Block>
          <Block n="2" title="المعلومات التي نجمعها">
            قد نقوم بجمع بيانات أساسية مثل الاسم، البريد الإلكتروني، رقم الهاتف، والمرحلة الدراسية، وذلك بغرض
            تقديم الخدمة التعليمية والتواصل معك بشأن الكورسات والمحتوى التعليمي.
          </Block>
          <Block n="3" title="استخدام البيانات">
            نستخدم بياناتك لإدارة حسابك، توفير الوصول للكورسات، تحسين تجربة الاستخدام، وإرسال التحديثات والإشعارات
            المتعلقة بالمحتوى التعليمي فقط. لا نشارك بياناتك مع أي طرف ثالث لأغراض تسويقية.
          </Block>
          <Block n="4" title="حماية البيانات">
            نتبع إجراءات أمنية تقنية وتنظيمية لحماية بياناتك من الوصول غير المصرّح به أو الفقد أو التغيير، مع
            التأكيد على أن لا نظام إلكتروني يمكن اعتباره آمنًا بنسبة 100%.
          </Block>
          <Block n="5" title="ملفات تعريف الارتباط (Cookies)">
            قد نستخدم ملفات تعريف الارتباط لتحسين أداء الموقع وتجربة المستخدم. يمكنك التحكم في هذه الملفات من
            إعدادات المتصفح الخاص بك.
          </Block>
          <Block n="6" title="حقوق المستخدم">
            يحق لك الوصول إلى بياناتك أو طلب تعديلها أو حذفها في أي وقت عبر التواصل معنا على أرقامنا أو قنواتنا
            الرسمية الموضحة في الموقع.
          </Block>
          <Block n="7" title="تعديلات على السياسة">
            نحتفظ بحق تعديل سياسة الخصوصية في أي وقت، وسيتم نشر التعديلات على هذه الصفحة فور تطبيقها.
          </Block>
        </article>
      </section>
    </SiteLayout>
  );
}

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-card border border-border rounded-2xl p-6 lg:p-8">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-10 h-10 rounded-xl bg-gold-gradient text-navy-deep font-black flex items-center justify-center">{n}</span>
        <h2 className="text-xl lg:text-2xl font-extrabold text-navy">{title}</h2>
      </div>
      <p>{children}</p>
    </section>
  );
}
