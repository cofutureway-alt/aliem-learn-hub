import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthLayout, Field } from "@/components/AuthLayout";

export const Route = createFileRoute("/auth/signup")({
  head: () => ({
    meta: [
      { title: "إنشاء حساب | مستر علي مصطفى" },
      { name: "description", content: "أنشئ حسابًا جديدًا في منصة مستر علي مصطفى وابدأ رحلتك في تعلم اللغة الإنجليزية." },
    ],
  }),
  component: SignupPage,
});

function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthLayout
      title="إنشاء حساب جديد"
      subtitle="انضم لمنصة مستر علي مصطفى وابدأ التعلم اليوم."
      footer={
        <>
          لديك حساب بالفعل؟{" "}
          <Link to="/auth/login" className="text-emerald font-bold hover:underline">سجّل الدخول</Link>
        </>
      }
    >
      {submitted ? (
        <div className="rounded-xl border border-emerald/30 bg-emerald/5 text-navy p-5 text-sm">
          تم استلام بياناتك (عرض فقط). لتفعيل إنشاء الحسابات الفعلي يلزم تفعيل قاعدة بيانات للموقع.
        </div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="space-y-5"
        >
          <Field label="الاسم بالكامل" name="name" placeholder="أحمد محمد" />
          <Field label="البريد الإلكتروني" type="email" name="email" placeholder="you@example.com" />
          <Field label="رقم الهاتف" type="tel" name="phone" placeholder="01xxxxxxxxx" />
          <Field label="كلمة المرور" type="password" name="password" placeholder="••••••••" />

          <label className="flex items-start gap-2 text-sm text-muted-foreground cursor-pointer">
            <input type="checkbox" required className="mt-1 w-4 h-4 accent-emerald" />
            <span>
              أوافق على <Link to="/terms" className="text-emerald font-semibold hover:underline">الشروط والأحكام</Link>{" "}
              و <Link to="/privacy" className="text-emerald font-semibold hover:underline">سياسة الخصوصية</Link>.
            </span>
          </label>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-emerald text-white font-bold hover:bg-emerald-soft transition-colors"
          >
            إنشاء الحساب
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
