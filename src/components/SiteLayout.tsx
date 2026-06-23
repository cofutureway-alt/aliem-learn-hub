import { Link } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import logoAsset from "@/assets/logo.png.asset.json";
import { FacebookIcon, YouTubeIcon, WhatsAppIcon, PhoneIcon } from "./AnimatedIcons";

const navLinks = [
  { to: "/", label: "الرئيسية" },
  { to: "/courses", label: "الكورسات" },
  { to: "/about", label: "من نحن" },
  { to: "/privacy", label: "سياسة الخصوصية" },
  { to: "/terms", label: "الشروط والأحكام" },
] as const;

export const phones = ["01203895947", "01277864679"];
export const social = {
  facebook: "https://www.facebook.com/share/1LYpycyRDY/",
  youtube: "https://youtube.com/@alimostafa4963?si=9mpdNlTsEVYnLMjI",
  whatsapp: "https://whatsapp.com/channel/0029VbCgRY73bbV80QfRcF0a",
};

export function SiteLayout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 h-20 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <img src={logoAsset.url} alt="مستر علي مصطفى" className="h-12 w-12 object-contain transition-transform group-hover:scale-105" />
            <div className="hidden sm:block leading-tight">
              <div className="font-extrabold text-navy text-base">مستر علي مصطفى</div>
              <div className="text-xs text-gold font-semibold">منصة تعليم اللغة الإنجليزية</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(l => (
              <Link key={l.to} to={l.to} className="px-4 py-2 rounded-full text-sm font-semibold text-foreground/70 hover:text-navy hover:bg-muted transition-colors"
                activeProps={{ className: "px-4 py-2 rounded-full text-sm font-semibold text-navy bg-muted" }}
                activeOptions={{ exact: true }}>
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/auth/login"
              className="hidden md:inline-flex items-center px-4 py-2.5 rounded-full text-sm font-bold text-navy hover:text-emerald transition-colors">
              تسجيل الدخول
            </Link>
            <Link to="/auth/signup"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald text-white font-bold text-sm hover:bg-emerald-soft transition-colors">
              إنشاء حساب
            </Link>
            <button onClick={() => setOpen(v => !v)} className="lg:hidden p-2 rounded-lg bg-muted" aria-label="القائمة">
              <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                {open ? <><path d="M6 6l12 12"/><path d="M18 6L6 18"/></> : <><path d="M4 7h16"/><path d="M4 12h16"/><path d="M4 17h16"/></>}
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav className="lg:hidden border-t border-border/60 bg-background">
            <div className="px-5 py-3 flex flex-col">
              {navLinks.map(l => (
                <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                  className="py-3 text-base font-semibold text-foreground/80 border-b border-border/50">
                  {l.label}
                </Link>
              ))}
              <Link to="/auth/login" onClick={() => setOpen(false)} className="py-3 text-base font-bold text-navy border-b border-border/50">تسجيل الدخول</Link>
              <Link to="/auth/signup" onClick={() => setOpen(false)} className="py-3 text-base font-bold text-emerald">إنشاء حساب</Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-navy-deep text-white/85 mt-20">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoAsset.url} alt="" className="h-14 w-14 object-contain bg-white rounded-xl p-1.5" />
              <div>
                <div className="text-xl font-extrabold text-white">مستر علي مصطفى</div>
                <div className="text-gold text-sm font-semibold">English Teacher</div>
              </div>
            </div>
            <p className="text-white/70 leading-relaxed max-w-md">
              منصة تعليمية متخصصة في تدريس اللغة الإنجليزية لجميع المراحل الدراسية بأسلوب حديث ومبسط يجمع بين الشرح الاحترافي والتطبيق العملي.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              {navLinks.map(l => (
                <li key={l.to}><Link to={l.to} className="hover:text-gold transition-colors">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-sm">
              {phones.map(p => (
                <li key={p}>
                  <a href={`tel:${p}`} className="flex items-center gap-2 hover:text-gold transition-colors" dir="ltr">
                    <PhoneIcon className="w-4 h-4 text-gold" /> {p}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-3 mt-5">
              <a href={social.facebook} target="_blank" rel="noreferrer" aria-label="فيسبوك"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-all">
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a href={social.youtube} target="_blank" rel="noreferrer" aria-label="يوتيوب"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-all">
                <YouTubeIcon className="w-5 h-5" />
              </a>
              <a href={social.whatsapp} target="_blank" rel="noreferrer" aria-label="واتساب"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-navy-deep flex items-center justify-center transition-all">
                <WhatsAppIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-sm text-white/60">
          © {new Date().getFullYear()} منصة مستر علي مصطفى — جميع الحقوق محفوظة
        </div>
      </footer>
    </div>
  );
}
