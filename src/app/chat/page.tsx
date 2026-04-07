'use client';

import { useChat } from '@ai-sdk/react';
import { FormEvent, useEffect, useRef, KeyboardEvent, useState, Suspense } from 'react';
import { Sun, Send, ShieldCheck, Zap, User, IndianRupee, ArrowLeft, CheckCircle } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useRouter, useSearchParams } from 'next/navigation';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─── Lead data shape ──────────────────────────────────────────────────────────
interface LeadData {
  monthlyBill?: string;
  propertyOwnership?: string;
  roofInfo?: string;
  location?: string;
  name?: string;
  phone?: string;
  interested?: boolean;
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 msg-appear">
      <div className="flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center border bg-primary/10 border-primary/30 text-primary avatar-surya">
        <Sun size={16} className="sun-spin" />
      </div>
      <div className="px-5 py-4 rounded-2xl rounded-bl-sm bg-secondary/80 border border-white/5 backdrop-blur-sm flex items-center gap-2">
        <span className="dot" />
        <span className="dot" />
        <span className="dot" />
      </div>
    </div>
  );
}

// ─── Lead Summary Panel ───────────────────────────────────────────────────────
function LeadSummary({ lead }: { lead: LeadData }) {
  const fields = [
    { label: 'Monthly Bill', value: lead.monthlyBill },
    { label: 'Property', value: lead.propertyOwnership },
    { label: 'Roof Space', value: lead.roofInfo },
    { label: 'Location', value: lead.location },
    { label: 'Name', value: lead.name },
    { label: 'Phone', value: lead.phone },
    { label: 'Interested', value: lead.interested !== undefined ? (lead.interested ? 'Yes' : 'No') : undefined },
  ].filter(f => f.value);

  if (fields.length === 0) return null;

  return (
    <div className="stat-card rounded-2xl p-4 space-y-2">
      <p className="text-xs font-semibold text-primary mb-3 flex items-center gap-1.5">
        <CheckCircle size={12} /> Your Profile
      </p>
      {fields.map(({ label, value }) => (
        <div key={label} className="flex justify-between text-xs">
          <span className="text-muted-foreground">{label}</span>
          <span className="text-foreground font-medium">{value}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Sidebar Stat Card ────────────────────────────────────────────────────────
function StatCard({ icon, iconClass, title, description }: {
  icon: React.ReactNode; iconClass: string; title: string; description: string;
}) {
  return (
    <div className="stat-card space-y-2">
      <div className={cn('flex items-center gap-2 font-semibold text-sm', iconClass)}>
        {icon}
        <h3>{title}</h3>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

// ─── Main Chat Interface (Internal) ───────────────────────────────────────────
function ChatInterface() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const lang = searchParams.get('lang') || 'english';
  const [leadData, setLeadData] = useState<LeadData>({});

  // Localized Greetings
  const getGreeting = () => {
    switch(lang) {
      case 'hindi': return '🙏 नमस्ते! मैं हूँ **Surya** — Mierae Solar का फ्री एडवाइजर!\n\nमैं आपकी मदद करूँगा:\n✅ बिजली बिल जीरो करना\n✅ सरकारी सब्सिडी (up to ₹78,000) क्लेम करना\n✅ फ्री साइट विजिट बुक करना\n\n👉 **सबसे पहले बताएं — आपका मंथली बिजली बिल कितना आता है?** (e.g., ₹1,500)';
      case 'telugu': return '🙏 నమస్తే! నేను **సూర్య** — Mierae Solar ఫ్రీ అడ్వైజర్!\n\nనేను మీకు సహాయం చేస్తాను:\n✅ కరెంటు బిల్లును సున్నా చేయడం\n✅ ప్రభుత్వ సబ్సిడీ (up to ₹78,000) పొందడం\n✅ ఫ్రీ సైట్ విజిట్ బుక్ చేయడం\n\n👉 **ముందుగా చెప్పండి — మీ నెలవారీ కరెంటు బిల్లు ఎంత వస్తుంది?** (e.g., ₹1,500)';
      case 'kannada': return '🙏 ನಮಸ್ತೆ! ನಾನು **ಸೂರ್ಯ** — Mierae Solar ಉಚಿತ ಸಲಹೆಗಾರ!\n\nನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇನೆ:\n✅ ವಿದ್ಯುತ್ ಬಿಲ್ ಶೂನ್ಯ ಮಾಡುವುದು\n✅ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ (up to ₹78,000) ಪಡೆಯುವುದು\n✅ ಉಚಿತ ಸೈಟ್ ವಿಸಿಟ್ ಬುಕ್ ಮಾಡುವುದು\n\n👉 **ಮೊದಲು ತಿಳಿಸಿ — ನಿಮ್ಮ ತಿಂಗಳ ವಿದ್ಯುತ್ ಬಿಲ್ ಎಷ್ಟು ಬರುತ್ತದೆ?** (e.g., ₹1,500)';
      case 'tamil': return '🙏 வணக்கம்! நான் **சூர்யா** — Mierae Solar இலவச ஆலோசகர்!\n\nநான் உங்களுக்கு உதவுவேன்:\n✅ மின்சார கட்டணத்தை பூஜ்ஜியமாக்க\n✅ அரசு மானியம் (up to ₹78,000) பெற\n✅ இலவச சைட் விசிட் புக் செய்ய\n\n👉 **முதலில் சொல்லுங்கள் — உங்கள் மாத மின்சார கட்டணம் எவ்வளவு?** (e.g., ₹1,500)';
      case 'odia': return '🙏 ନମସ୍କାର! ମୁଁ **ସୂର୍ଯ୍ୟ** — Mierae Solar ମାଗଣା ପରାମର୍ଶଦାତା!\n\nମୁଁ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିବି:\n✅ ବିଦ୍ୟୁତ୍ ବିଲ୍ ଶୂନ୍ୟ କରିବା\n✅ ସରକାରୀ ସବସିଡି (up to ₹78,000) ପାଇବା\n✅ ମାଗଣା ସାଇଟ୍ ଭିଜିଟ୍ ବୁକ୍ କରିବା\n\n👉 **ପ୍ରଥମେ କୁହନ୍ତୁ — ଆପଣଙ୍କ ମାସିକ ବିଦ୍ୟୁତ୍ ବିଲ୍ କେତେ ଆସେ?** (e.g., ₹1,500)';
      default: return '🙏 Namaste! I am **Surya** — Mierae Solar’s free advisor!\n\nI will help you:\n✅ Reduce electricity bill to zero\n✅ Claim govt subsidy (up to ₹78,000)\n✅ Book a free site visit\n\n👉 **First, tell me — what is your monthly electricity bill?** (e.g., ₹1,500)';
    }
  };

  const { messages, input, handleInputChange, setInput, append, isLoading } = useChat({
    api: '/api/chat',
    initialMessages: [
      {
        id: 'welcome',
        role: 'assistant',
        content: getGreeting(),
      },
    ],
    onFinish: (message) => {
      extractLeadData(message.content);
    },
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isLoading]);

  const extractLeadData = (content: string) => {
    if (content.includes('LEAD_CAPTURED::')) {
      try {
        const raw = content.split('LEAD_CAPTURED::')[1].trim();
        const parsed = JSON.parse(raw);
        setLeadData(prev => ({
          ...prev,
          name: parsed.name,
          phone: parsed.phone,
          location: parsed.city,
          monthlyBill: parsed.bill,
          propertyOwnership: parsed.house_type,
          interested: parsed.interested
        }));
      } catch(e) {}
    }
  };

  const sendMessage = (text: string) => {
    if (!text.trim() || isLoading) return;
    append({ role: 'user', content: text });
    setInput('');
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    sendMessage(input);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  // Quick-reply suggestions based on conversation stage
  const getQuickReplies = () => {
    const lastAssistant = [...messages].reverse().find(m => m.role === 'assistant');
    if (!lastAssistant) return [];
    const t = lastAssistant.content.toLowerCase();
    
    // Multi-language quick replies
    const replies = {
      bill: {
        english: ['₹500–1,000', '₹1,000–2,000', '₹2,000–5,000', '₹5,000+'],
        hindi: ['₹500–1,000', '₹1,000–2,000', '₹2,000–5,000', '₹5,000+'],
        telugu: ['₹500–1,000', '₹1,000–2,000', '₹2,000–5,000', '₹5,000+'],
      },
      ownership: {
        english: ['Own House', 'Rented', 'Family Owned'],
        hindi: ['खुद का मकान', 'किराए पर', 'फैमिली का है'],
        telugu: ['సొంత ఇల్లు', 'అద్దె ఇల్లు', 'ఫ్యామిలీ ది'],
      }
    };

    if (t.includes('bill') || t.includes('bijli') || t.includes('बिल्लु') || t.includes('బిల్‌')) {
      return lang === 'telugu' ? replies.bill.telugu : lang === 'hindi' ? replies.bill.hindi : replies.bill.english;
    }
    if (t.includes('property') || t.includes('owner') || t.includes('ghar') || t.includes('ఇల్లు')) {
      return lang === 'telugu' ? replies.ownership.telugu : lang === 'hindi' ? replies.ownership.hindi : replies.ownership.english;
    }
    return [];
  };

  const quickReplies = getQuickReplies();

  return (
    <div className="flex h-screen h-dvh overflow-hidden bg-background">

      {/* ── Desktop Sidebar ─────────────────────────────────── */}
      <aside
        className="hidden lg:flex w-80 xl:w-[340px] flex-col p-6 border-r border-border/60 glass-panel overflow-y-auto"
        aria-label="Solar information panel"
      >
        {/* Back + Logo */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => router.push('/')}
            className="p-1.5 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Back to home"
          >
            <ArrowLeft size={16} />
          </button>
          <span className="relative flex items-center justify-center h-9 w-9">
            <span className="absolute inset-0 rounded-full bg-[hsl(38,92%,50%,0.15)] ring-pulse" />
            <Sun className="h-5 w-5 text-primary sun-spin relative z-10" aria-hidden />
          </span>
          <h1 className="text-lg font-bold tracking-tight text-foreground">
            Mierae <span className="text-primary">Solar</span>
          </h1>
        </div>

        {/* Surya persona */}
        <div className="flex items-center gap-3 mb-6 p-3 rounded-xl bg-primary/5 border border-primary/15">
          <div className="h-10 w-10 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center avatar-surya flex-shrink-0">
            <Sun size={18} className="text-primary sun-spin" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">Surya</p>
            <p className="text-[11px] text-primary">Solar Advisor · Online</p>
          </div>
          <span className="ml-auto w-2 h-2 rounded-full bg-green-400 ring-2 ring-green-400/20 flex-shrink-0" />
        </div>

        {/* Lead summary (updates live) */}
        <LeadSummary lead={leadData} />

        {/* Info cards */}
        <nav className="mt-6 space-y-3" aria-label="Solar highlights">
          <StatCard icon={<Zap size={16} />} iconClass="text-primary"
            title="Zero Electricity Bills"
            description="25-year warranty panels. 3–4 year full payback." />
          <StatCard icon={<IndianRupee size={16} />} iconClass="text-green-400"
            title="Up to ₹78,000 Subsidy"
            description="Deposited directly to your bank within 30 days." />
          <StatCard icon={<ShieldCheck size={16} />} iconClass="text-sky-400"
            title="MNRE Verified Installer"
            description="No middlemen. Full transparency in pricing." />
        </nav>

        {/* Footer */}
        <div className="mt-auto pt-5 border-t border-border/50">
          <p className="text-[10px] text-muted-foreground/50 text-center leading-relaxed">
            AES-256 encrypted · MNRE Registered<br />© Mierae Solar 2026
          </p>
        </div>
      </aside>

      {/* ── Chat Column ──────────────────────────────────────── */}
      <main className="flex flex-col flex-1 min-w-0" aria-label="Chat with Surya">

        {/* Mobile header */}
        <header className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-border/60 glass-panel safe-top flex-shrink-0">
          <button
            onClick={() => router.push('/')}
            className="p-1.5 rounded-lg hover:bg-white/5 text-muted-foreground"
            aria-label="Back to home"
          >
            <ArrowLeft size={16} />
          </button>
          <span className="relative flex items-center justify-center h-8 w-8">
            <span className="absolute inset-0 rounded-full bg-[hsl(38,92%,50%,0.10)] ring-pulse" />
            <Sun className="h-5 w-5 text-primary sun-spin relative z-10" aria-hidden />
          </span>
          <div className="flex-1 min-w-0">
            <h1 className="text-sm font-bold text-foreground">Surya · Mierae Solar</h1>
            <p className="text-[10px] text-green-400">● Online — Free Advisor</p>
          </div>
        </header>

        {/* ── Message list ────────────────────────────────────── */}
        <div
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-6 sm:px-6 lg:px-10"
          role="log"
          aria-live="polite"
          aria-label="Chat messages"
        >
          <div className="max-w-2xl mx-auto space-y-5">
            {messages.map((message, idx) => {
              const isUser = message.role === 'user';
              return (
                <div
                  key={message.id}
                  className={cn('flex w-full msg-appear', isUser ? 'justify-end' : 'justify-start')}
                  style={{ animationDelay: idx < 3 ? `${idx * 60}ms` : '0ms' }}
                >
                  <div className={cn('flex max-w-[88%] sm:max-w-[78%] items-end gap-2', isUser ? 'flex-row-reverse' : 'flex-row')}>
                    {/* Avatar */}
                    <div
                      aria-hidden
                      className={cn(
                        'flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center border text-sm',
                        isUser
                          ? 'bg-secondary border-white/10 text-muted-foreground'
                          : 'bg-primary/10 border-primary/25 text-primary avatar-surya'
                      )}
                    >
                      {isUser ? <User size={15} /> : <Sun size={16} className="sun-spin" />}
                    </div>

                    {/* Bubble — render newlines */}
                    <div
                      className={cn(
                        'px-4 py-3 rounded-2xl text-[14.5px] sm:text-[15px] leading-relaxed whitespace-pre-wrap',
                        isUser
                          ? 'bg-primary text-primary-foreground rounded-br-sm shadow-md'
                          : 'bg-secondary/70 border border-white/[0.06] text-foreground rounded-bl-sm backdrop-blur-sm shadow-sm'
                      )}
                    >
                      {message.content.split('LEAD_CAPTURED::')[0].trim()}
                    </div>
                  </div>
                </div>
              );
            })}

            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} className="h-2" aria-hidden />
          </div>
        </div>

        {/* ── Quick replies ────────────────────────────────────── */}
        {quickReplies.length > 0 && !isLoading && (
          <div className="flex-shrink-0 px-4 sm:px-6 lg:px-10 pb-2 overflow-x-auto">
            <div className="max-w-2xl mx-auto flex gap-2">
              {quickReplies.map(reply => (
                <button
                  key={reply}
                  onClick={() => sendMessage(reply)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium bg-secondary/60 border border-white/10 text-foreground hover:border-primary/40 hover:bg-primary/10 transition-all duration-150"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ── Input bar ────────────────────────────────────────── */}
        <div className="flex-shrink-0 px-4 pb-4 pt-2 sm:px-6 sm:pb-5 lg:px-10 lg:pb-6 safe-bottom">
          <form onSubmit={onSubmit} className="max-w-2xl mx-auto" aria-label="Send a message">
            <div className="chat-input-wrap">
              <input
                ref={inputRef}
                id="chat-input"
                type="text"
                autoComplete="off"
                autoCorrect="on"
                autoCapitalize="sentences"
                spellCheck
                inputMode="text"
                enterKeyHint="send"
                value={input}
                onChange={handleInputChange}
                onKeyDown={onKeyDown}
                disabled={isLoading}
                placeholder="Type your message…"
                aria-label="Chat message input"
                className="flex-1 min-w-0 bg-transparent border-0 py-2.5 px-2 text-foreground placeholder:text-muted-foreground/60 focus:outline-none"
                style={{ fontSize: 'max(16px, 1rem)' }}
              />
              <button
                id="chat-send-btn"
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="btn-send"
              >
                <Send size={18} aria-hidden />
              </button>
            </div>
          </form>
          <p className="text-center mt-2.5 text-[11px] text-muted-foreground/45">
            Powered by Groq AI · Surya may sometimes make errors · Free consultation
          </p>
        </div>
      </main>
    </div>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={
      <div className="flex h-screen items-center justify-center bg-background text-primary">
        <Sun size={48} className="sun-spin" />
      </div>
    }>
      <ChatInterface />
    </Suspense>
  );
}
