'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sun, Zap, IndianRupee, ShieldCheck, ArrowRight, Star, CheckCircle } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [starting, setStarting] = useState(false);
  const [lang, setLang] = useState('english');

  const handleStart = () => {
    setStarting(true);
    setTimeout(() => router.push(`/chat?lang=${lang}`), 300);
  };

  return (
    <div className="min-h-screen min-h-dvh bg-background flex flex-col overflow-x-hidden">

      {/* ── Ambient background orbs ─────────────────────────── */}
      <div aria-hidden className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-[hsl(38,92%,50%,0.07)] blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-[hsl(25,80%,40%,0.06)] blur-[100px]" />
      </div>

      {/* ── Header ──────────────────────────────────────────── */}
      <header className="relative z-10 flex items-center justify-between px-4 sm:px-10 py-4 border-b border-border/40 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="relative flex items-center justify-center h-8 w-8 sm:h-9 sm:h-9">
            <span className="absolute inset-0 rounded-full bg-[hsl(38,92%,50%,0.15)] ring-pulse" />
            <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-primary sun-spin relative z-10" aria-hidden />
          </span>
          <span className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
            Mierae <span className="text-primary">Solar</span>
          </span>
        </div>

        {/* Language Selector */}
        <div className="flex items-center gap-1 sm:gap-2">
          <select 
            aria-label="Select Language"
            className="bg-secondary/50 border border-white/10 rounded-lg px-2 py-1.5 text-[11px] sm:text-xs font-medium focus:outline-none focus:ring-1 focus:ring-primary/40 appearance-none cursor-pointer hover:bg-secondary/80 transition-colors"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
          >
            <option value="english">English</option>
            <option value="hindi">हिन्दी</option>
            <option value="kannada">ಕನ್ನಡ</option>
            <option value="tamil">தமிழ்</option>
            <option value="odia">ଓଡ଼ିଆ</option>
            <option value="telugu">తెలుగు</option>
          </select>
        </div>
      </header>

      {/* ── Hero Section ─────────────────────────────────────── */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-16 sm:py-24 text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold mb-8 msg-appear">
          <Star size={12} fill="currentColor" />
          PM-Surya Ghar Scheme · Up to ₹78,000 Subsidy
          <Star size={12} fill="currentColor" />
        </div>

        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground max-w-3xl leading-[1.1] mb-6 msg-appear"
          style={{ animationDelay: '60ms' }}
        >
          Cut Your Electricity Bill to{' '}
          <span className="text-primary">Zero</span>
          <br className="hidden sm:block" /> with Solar Power ☀️
        </h1>

        <p
          className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mb-10 msg-appear"
          style={{ animationDelay: '120ms' }}
        >
          Meet <strong className="text-foreground">Surya</strong> — your personal solar advisor from Mierae Solar. Get a free savings estimate, government subsidy details, and a free site visit booking in minutes.
        </p>

        {/* Surya greeting card */}
        <div
          className="glass-panel rounded-2xl p-5 max-w-md w-full mb-10 text-left msg-appear"
          style={{ animationDelay: '180ms' }}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center avatar-surya">
              <Sun size={18} className="text-primary sun-spin" />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-primary mb-1">Surya · Mierae Solar Advisor</p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                🙏 Namaste! I'm <strong>Surya</strong>, your free solar consultant. I'll help you understand how much you can save on electricity bills and how to get government subsidies.
                <br /><br />
                क्या आपका monthly बिजली बिल ₹1,000 से ज़्यादा है? Let's talk! 💡
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          id="start-chat-btn"
          onClick={handleStart}
          disabled={starting}
          className="group flex items-center gap-3 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-base sm:text-lg shadow-lg transition-all duration-200 hover:bg-[hsl(38,92%,44%)] hover:shadow-[0_0_28px_-4px_hsl(38,92%,50%,0.5)] hover:scale-105 active:scale-95 disabled:opacity-60 msg-appear"
          style={{ animationDelay: '240ms' }}
          aria-label="Start free consultation with Surya"
        >
          <span>{starting ? 'Starting…' : 'Start Free Consultation'}</span>
          <ArrowRight
            size={20}
            className="transition-transform group-hover:translate-x-1"
          />
        </button>

        <p className="mt-4 text-xs text-muted-foreground/50 msg-appear" style={{ animationDelay: '280ms' }}>
          No registration required · 100% free · Takes 2 minutes
        </p>

        {/* ── Trust Strips ─────────────────────────────────── */}
        <div
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl w-full msg-appear"
          style={{ animationDelay: '320ms' }}
        >
          {[
            {
              icon: <Zap size={20} />,
              color: 'text-primary',
              bg: 'bg-primary/10 border-primary/20',
              title: 'Zero Electricity Bills',
              desc: '25-year panel warranty. 3–4 year full payback period.',
            },
            {
              icon: <IndianRupee size={20} />,
              color: 'text-green-400',
              bg: 'bg-green-400/10 border-green-400/20',
              title: '₹78,000 Subsidy',
              desc: 'Directly to your bank within 30 days of installation.',
            },
            {
              icon: <ShieldCheck size={20} />,
              color: 'text-sky-400',
              bg: 'bg-sky-400/10 border-sky-400/20',
              title: 'MNRE Verified',
              desc: 'Government registered. No hidden fees, no middlemen.',
            },
          ].map(({ icon, color, bg, title, desc }) => (
            <div key={title} className={`stat-card border ${bg} rounded-2xl p-5 text-left`}>
              <div className={`flex items-center gap-2 font-semibold text-sm mb-2 ${color}`}>
                {icon}
                <span>{title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Social proof strip */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-6 text-xs text-muted-foreground/60 msg-appear"
          style={{ animationDelay: '380ms' }}
        >
          {['2,400+ Installations', '₹12 Cr+ Subsidies Secured', '4.9★ Customer Rating', 'AP · TS · Odisha'].map(item => (
            <span key={item} className="flex items-center gap-1.5">
              <CheckCircle size={12} className="text-green-400" />
              {item}
            </span>
          ))}
        </div>
      </main>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="relative z-10 text-center py-5 border-t border-border/30 text-[11px] text-muted-foreground/40">
        © 2026 Mierae Solar · AES-256 Encrypted · MNRE Registered · AI responses may vary
      </footer>
    </div>
  );
}
