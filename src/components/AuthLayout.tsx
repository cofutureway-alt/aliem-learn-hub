import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logoAsset from "@/assets/logo.png.asset.json";

export function AuthLayout({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2 bg-background">
      {/* Side panel — desktop only */}
      <div className="hidden lg:flex relative bg-navy text-white p-10 lg:p-14 flex-col justify-between overflow-hidden">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: "linear-gradient(var(--emerald) 1px, transparent 1px), linear-gradient(90deg, var(--emerald) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-emerald/30 blur-3xl" />

        <Link to="/" className="relative flex items-center gap-3 w-fit">
          <img src={logoAsset.url} alt="مستر علي مصطفى" className="h-12 w-12 object-contain bg-white/10 rounded-xl p-1.5" />
          <div className="leading-tight">
            <div className="font-extrabold text-white">مستر علي مصطفى</div>
            <div className="text-xs text-emerald-soft font-semibold">English Teacher</div>
          </div>
        </Link>

        <div className="relative max-w-md">
          <div className="text-emerald-soft text-sm font-bold tracking-[0.3em] mb-3">EXCELLENCE IN ENGLISH</div>
          <h2 className="text-3xl lg:text-4xl font-black leading-tight mb-5">
            ابدأ رحلتك في تعلم الإنجليزية بثقة
          </h2>
          <p className="text-white/75 leading-relaxed">
            انضم لآلاف الطلاب اللي حسّنوا مستواهم مع مستر علي مصطفى من خلال كورسات احترافية ومتابعة مستمرة.
          </p>
        </div>

        <div className="relative text-sm text-white/60">
          © {new Date().getFullYear()} منصة مستر علي مصطفى
        </div>
      </div>

      {/* Form */}
      <div className="flex flex-col min-h-screen lg:min-h-0 px-5 py-8 lg:p-12">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between mb-8">
          <Link to="/" className="flex items-center gap-2.5">
            <img src={logoAsset.url} alt="مستر علي مصطفى" className="h-11 w-11 object-contain bg-navy/5 rounded-xl p-1.5" />
            <div className="leading-tight">
              <div className="font-extrabold text-navy text-sm">مستر علي مصطفى</div>
              <div className="text-[11px] text-emerald font-bold">English Teacher</div>
            </div>
          </Link>
          <Link to="/" className="text-xs text-muted-foreground hover:text-emerald inline-flex items-center gap-1 font-semibold">
            الرئيسية
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-md">
            <Link to="/" className="hidden lg:inline-flex text-sm text-muted-foreground hover:text-emerald items-center gap-1 mb-6">
              <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>
              عودة للرئيسية
            </Link>
            <h1 className="text-2xl lg:text-3xl font-black text-navy mb-2">{title}</h1>
            <p className="text-muted-foreground text-sm lg:text-base mb-7">{subtitle}</p>
            {children}
            <div className="mt-8 text-center text-sm text-muted-foreground">{footer}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Field({
  label, type = "text", placeholder, name,
}: { label: string; type?: string; placeholder?: string; name: string }) {
  return (
    <label className="block">
      <span className="block text-sm font-bold text-navy mb-1.5">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full h-12 px-4 rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-emerald focus:border-emerald transition-all"
      />
    </label>
  );
}
