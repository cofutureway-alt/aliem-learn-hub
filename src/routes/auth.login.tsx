import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { AuthLayout, Field } from "@/components/AuthLayout";

export const Route = createFileRoute("/auth/login")({
  head: () => ({
    meta: [
      { title: "تسجيل الدخول | مستر علي مصطفى" },
      { name: "description", content: "سجّل الدخول إلى حسابك في منصة مستر علي مصطفى." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <AuthLayout
      title="تسجيل الدخول"
      subtitle="مرحبًا بعودتك! ادخل بياناتك للوصول إلى حسابك."
      footer={
        <>
          ليس لديك حساب؟{" "}
          <Link to="/auth/signup" className="text-emerald font-bold hover:underline">أنشئ حساب جديد</Link>
        </>
      }
    >
      {submitted ? (
        <div className="rounded-xl border border-emerald/30 bg-emerald/5 text-navy p-5 text-sm">
          هذه واجهة عرض فقط — لتفعيل تسجيل الدخول الفعلي يلزم تفعيل قاعدة بيانات للموقع.
        </div>
      ) : (
        <form
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
          className="space-y-5"
        >
          <Field label="البريد الإلكتروني" type="email" name="email" placeholder="you@example.com" />
          <Field label="كلمة المرور" type="password" name="password" placeholder="••••••••" />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted-foreground cursor-pointer">
              <input type="checkbox" className="w-4 h-4 accent-emerald" /> تذكرني
            </label>
            <a href="#" className="text-emerald font-semibold hover:underline">نسيت كلمة المرور؟</a>
          </div>

          <button
            type="submit"
            className="w-full h-12 rounded-xl bg-navy text-white font-bold hover:bg-emerald transition-colors"
          >
            تسجيل الدخول
          </button>
        </form>
      )}
    </AuthLayout>
  );
}
