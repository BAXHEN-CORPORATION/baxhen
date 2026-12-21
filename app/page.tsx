"use client";

import { Suspense } from "react";
import { translations } from "@/hooks/translations";
import { useLanguage } from "@/hooks/useLanguage";

// ── Icons ────────────────────────────────────────────────────────────────────

function IconWhatsApp() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function IconPhone() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 5.61 5.61l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function IconSms() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <polyline points="2 8 12 14 22 8" />
    </svg>
  )
}

function IconLoyalty() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

function IconChat() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

// ── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    Icon: IconWhatsApp,
    titleKey: "whatsappNarratives",
    descriptionKey: "whatsappDesc",
  },
  {
    Icon: IconPhone,
    titleKey: "simulatedCalls",
    descriptionKey: "callsDesc",
  },
  {
    Icon: IconSms,
    titleKey: "smsJourneys",
    descriptionKey: "smsDesc",
  },
  {
    Icon: IconLoyalty,
    titleKey: "lifetimeLoyalty",
    descriptionKey: "loyaltyDesc",
  },
] as const

const stats = [
  { value: "3x",   labelKey: "conversionLift" },
  { value: "68%",  labelKey: "moreEngagement" },
  { value: "100%", labelKey: "customBuilt"    },
  { value: "0",    labelKey: "templates"      },
] as const

// ── Page ─────────────────────────────────────────────────────────────────────

function HomeContent() {
  const { t } = useLanguage();
  return <HomeView t={t} />;
}

function HomeView({ t }: { t: (key: string) => string }) {
  const experienceFunnelUrl   = process.env.NEXT_PUBLIC_EXPERIENCE_FUNNEL_URL   ?? "/funnels/baxhen/invisibility-investigation/variant-a/hijacked-call"
  const startExperienceUrl    = process.env.NEXT_PUBLIC_START_EXPERIENCE_URL    ?? "/funnels/baxhen/invisibility-investigation/variant-a/hijacked-call"
  const startConversationUrl  = process.env.NEXT_PUBLIC_START_CONVERSATION_URL  ?? "#"

  return (
    <div style={{ background: "#0a0a0a" }} className="text-white min-h-screen overflow-x-hidden">

      {/* ── NAV ─────────────────────────────────────────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
        style={{
          borderBottom: "1px solid #141414",
          backdropFilter: "blur(14px)",
          background: "rgba(10,10,10,0.75)",
        }}
      >
        <a href="/" className="flex items-center">
          <span className="text-base font-semibold tracking-tight">
            baxh<span style={{ color: "#00e5ff" }}>e</span>n
          </span>
        </a>

        <a
          href={startExperienceUrl}
          className="text-xs font-semibold tracking-wide px-5 py-2.5 rounded-full transition-opacity hover:opacity-80"
          style={{ background: "#00e5ff", color: "#000" }}
        >
          {t("startExperience")}
        </a>
      </header>

      {/* ── HERO ────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-6 md:px-12 overflow-hidden">
        {/* subtle radial glow behind phone */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 75% 50%, rgba(0,229,255,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-24 items-center">

          {/* Left */}
          <div className="flex flex-col gap-7">
            <div
              className="hero-badge inline-flex items-center gap-2 w-fit text-[11px] font-medium tracking-widest uppercase px-4 py-2 rounded-full"
              style={{ border: "1px solid #1e1e1e", color: "#666" }}
            >
              <span style={{ color: "#00e5ff", fontSize: "6px" }}>●</span>
              {t("gamifiedBadge")}
            </div>

            <h1 className="hero-headline text-5xl md:text-6xl lg:text-[64px] font-semibold leading-[1.06] tracking-tight lowercase">
              {t("heroHeadline")}{" "}
              <span style={{ color: "#00e5ff" }}>{t("conversation")}</span>
            </h1>

            <p className="hero-body text-sm md:text-base leading-relaxed max-w-sm" style={{ color: "#777" }}>
              {t("heroBody")}
            </p>

            <a
              href={experienceFunnelUrl}
              className="hero-cta inline-flex w-fit items-center text-[11px] font-bold tracking-widest uppercase px-6 py-3.5 rounded-sm transition-all duration-200 hover:bg-[#00e5ff] hover:text-black"
              style={{ border: "1px solid #00e5ff", color: "#00e5ff" }}
            >
              {t("experienceFunnel")}
            </a>
          </div>

          {/* Right — iPhone 16 mockup */}
          <div className="hero-phone flex justify-center lg:justify-end">
            {/* Outer wrapper — needed for side-button absolute positioning */}
            <div className="relative" style={{ width: "284px" }}>

              {/* Action button (left) */}
              <div className="absolute" style={{ left: "-4px", top: "82px", width: "4px", height: "22px", borderRadius: "3px 0 0 3px", background: "linear-gradient(to right, #1c1c1c, #2a2a2a)", boxShadow: "-1px 0 4px rgba(0,0,0,0.6)" }} />
              {/* Volume up (left) */}
              <div className="absolute" style={{ left: "-4px", top: "118px", width: "4px", height: "38px", borderRadius: "3px 0 0 3px", background: "linear-gradient(to right, #1c1c1c, #2a2a2a)", boxShadow: "-1px 0 4px rgba(0,0,0,0.6)" }} />
              {/* Volume down (left) */}
              <div className="absolute" style={{ left: "-4px", top: "168px", width: "4px", height: "38px", borderRadius: "3px 0 0 3px", background: "linear-gradient(to right, #1c1c1c, #2a2a2a)", boxShadow: "-1px 0 4px rgba(0,0,0,0.6)" }} />
              {/* Power button (right) */}
              <div className="absolute" style={{ right: "-4px", top: "130px", width: "4px", height: "68px", borderRadius: "0 3px 3px 0", background: "linear-gradient(to left, #1c1c1c, #2a2a2a)", boxShadow: "1px 0 4px rgba(0,0,0,0.6)" }} />

              {/* iPhone frame */}
              <div
                style={{
                  borderRadius: "52px",
                  background: "linear-gradient(160deg, #2e2e2e 0%, #1a1a1a 60%, #222 100%)",
                  padding: "11px",
                  boxShadow: "0 0 0 1px #363636, 0 60px 120px rgba(0,0,0,0.85), 0 0 70px rgba(0,229,255,0.06)",
                }}
              >
                {/* Screen */}
                <div style={{ borderRadius: "42px", overflow: "hidden", background: "#0d0d0d" }}>

                  {/* Dynamic Island */}
                  <div className="flex justify-center" style={{ paddingTop: "14px", paddingBottom: "6px" }}>
                    <div style={{ width: "108px", height: "34px", borderRadius: "20px", background: "#000", boxShadow: "0 0 0 1px #1a1a1a" }} />
                  </div>

                  {/* Status bar */}
                  <div className="flex items-center justify-between" style={{ padding: "0 20px 8px", fontSize: "10px", color: "#999", fontWeight: 600 }}>
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5">
                      {/* Signal */}
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="#999">
                        <rect x="0"   y="5.5" width="2.5" height="4.5" rx="0.5" />
                        <rect x="3.8" y="3.5" width="2.5" height="6.5" rx="0.5" />
                        <rect x="7.5" y="1.5" width="2.5" height="8.5" rx="0.5" />
                        <rect x="11.2" y="0"  width="2.5" height="10"  rx="0.5" />
                      </svg>
                      {/* WiFi */}
                      <svg width="14" height="11" viewBox="0 0 14 11" fill="none" stroke="#999" strokeWidth="1.4" strokeLinecap="round">
                        <path d="M1 4C3 2 5 1.2 7 1.2S11 2 13 4" />
                        <path d="M3 6.2C4.4 5 5.7 4.4 7 4.4s2.6.6 4 1.8" />
                        <circle cx="7" cy="9.5" r="1.1" fill="#999" stroke="none" />
                      </svg>
                      {/* Battery */}
                      <div className="flex items-center" style={{ gap: "1px" }}>
                        <div style={{ width: "22px", height: "11px", border: "1px solid #999", borderRadius: "2.5px", padding: "2px" }}>
                          <div style={{ width: "65%", height: "100%", background: "#999", borderRadius: "1px" }} />
                        </div>
                        <div style={{ width: "2px", height: "5px", background: "#999", borderRadius: "0 1px 1px 0" }} />
                      </div>
                    </div>
                  </div>

                  {/* Chat header */}
                  <div className="flex items-center gap-3 px-4 py-3" style={{ borderBottom: "1px solid #1a1a1a" }}>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: "#00e5ff", color: "#000" }}>
                      L
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold">Leonardo · Baxhen</div>
                      <div className="text-[10px] font-medium" style={{ color: "#4ade80" }}>{t("online")}</div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex flex-col gap-3 px-4 pt-4 pb-2">
                    <div className="text-[11px] px-3.5 py-2.5 rounded-2xl rounded-tl-sm leading-relaxed max-w-[88%]" style={{ background: "#1e1e1e", color: "#ccc" }}>
                      {t("heyMessage")}
                    </div>
                    <div className="text-[11px] px-3.5 py-2.5 rounded-2xl rounded-tr-sm leading-relaxed max-w-[76%] self-end" style={{ background: "#00e5ff", color: "#000" }}>
                      {t("yeahMessage")}
                    </div>
                    <div className="text-[11px] px-3.5 py-2.5 rounded-2xl rounded-tl-sm leading-relaxed max-w-[92%]" style={{ background: "#1e1e1e", color: "#ccc" }}>
                      {t("coolMessage")}
                    </div>
                  </div>

                  {/* Typing dots */}
                  <div className="flex items-center gap-1.5 px-4 py-3">
                    <span className="dot-1 w-1.5 h-1.5 rounded-full inline-block" style={{ background: "#555" }} />
                    <span className="dot-2 w-1.5 h-1.5 rounded-full inline-block" style={{ background: "#555" }} />
                    <span className="dot-3 w-1.5 h-1.5 rounded-full inline-block" style={{ background: "#555" }} />
                  </div>

                  {/* iMessage input bar */}
                  <div className="flex items-center gap-2 px-3 py-2" style={{ borderTop: "1px solid #2a2a2a" }}>
                    <div className="flex-1 flex items-center px-3 py-1.5 rounded-full" style={{ background: "#2c2c2e", border: "1px solid #3a3a3c" }}>
                      <span className="text-[10px]" style={{ color: "#555" }}>{t("messagePlaceholder")}</span>
                    </div>
                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ background: "#00e5ff" }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 8L5 2L8 8" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>

                  {/* iOS Keyboard */}
                  {(() => {
                    const row1 = ['q','w','e','r','t','y','u','i','o','p']
                    const row2 = ['a','s','d','f','g','h','j','k','l']
                    const row3letters = ['z','x','c','v','b','n','m']
                    const keyStyle = { background: "#3a3a3c", color: "#fff", borderRadius: "5px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 400, height: "32px", flex: 1, boxShadow: "0 1px 0 #111" }
                    const specialKey = { ...keyStyle, background: "#1c1c1e", fontSize: "10px", flex: 1.5 }
                    return (
                      <div style={{ background: "#1c1c1e", padding: "8px 4px 4px", display: "flex", flexDirection: "column", gap: "8px" }}>
                        {/* Row 1 */}
                        <div style={{ display: "flex", gap: "5px", padding: "0 2px" }}>
                          {row1.map(k => <div key={k} style={keyStyle}>{k}</div>)}
                        </div>
                        {/* Row 2 — inset */}
                        <div style={{ display: "flex", gap: "5px", padding: "0 14px" }}>
                          {row2.map(k => <div key={k} style={keyStyle}>{k}</div>)}
                        </div>
                        {/* Row 3 — shift + letters + backspace */}
                        <div style={{ display: "flex", gap: "5px", padding: "0 2px" }}>
                          <div style={specialKey}>⇧</div>
                          <div style={{ flex: 0.3 }} />
                          {row3letters.map(k => <div key={k} style={keyStyle}>{k}</div>)}
                          <div style={{ flex: 0.3 }} />
                          <div style={specialKey}>⌫</div>
                        </div>
                        {/* Row 4 — 123 / space / return */}
                        <div style={{ display: "flex", gap: "5px", padding: "0 2px" }}>
                          <div style={{ ...specialKey, flex: 2 }}>123</div>
                          <div style={{ ...keyStyle, flex: 5 }}>space</div>
                          <div style={{ ...specialKey, flex: 2.5, fontSize: "9px" }}>return</div>
                        </div>
                      </div>
                    )
                  })()}

                  {/* Home indicator */}
                  <div className="flex justify-center py-2" style={{ background: "#1c1c1e" }}>
                    <div style={{ width: "118px", height: "5px", borderRadius: "3px", background: "#3a3a3c" }} />
                  </div>

                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ───────────────────────────────────────────────── */}
      <div style={{ borderTop: "1px solid #161616", borderBottom: "1px solid #161616" }}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map(({ value, labelKey }) => (
            <div key={labelKey} className="flex flex-col gap-2 items-center">
              <span
                className="text-[40px] font-bold leading-none tracking-tight"
                style={{ color: "#00e5ff" }}
              >
                {value}
              </span>
              <span
                className="text-[10px] uppercase tracking-widest font-semibold"
                style={{ color: "#555" }}
              >
                {t(labelKey)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map(({ Icon, titleKey, descriptionKey }) => (
            <div
              key={titleKey}
              className="flex flex-col gap-5 p-6 rounded-2xl transition-colors duration-200 hover:border-[#2a2a2a]"
              style={{ background: "#111", border: "1px solid #1a1a1a" }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "#1a1a1a", color: "#00e5ff" }}
              >
                <Icon />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-semibold text-sm">{t(titleKey)}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#666" }}>
                  {t(descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-5">
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight tracking-tight lowercase">
            {t("letsTalk")}
          </h2>
          <p className="text-base font-medium" style={{ color: "#00e5ff" }}>
            {t("letsWork")}
          </p>
          <p className="text-sm" style={{ color: "#555" }}>
            {t("noForms")}
          </p>
          <a
            href={startConversationUrl}
            className="inline-flex items-center gap-2.5 mt-3 text-[11px] font-bold tracking-widest uppercase px-7 py-4 rounded-full transition-opacity duration-200 hover:opacity-85"
            style={{ background: "#00e676", color: "#000" }}
          >
            <IconChat />
            {t("startConversation")}
          </a>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────────── */}
      <footer
        className="px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-5"
        style={{ borderTop: "1px solid #161616" }}
      >
        <a href="/" className="flex items-center">
          <span className="font-semibold text-sm">baxh<span style={{ color: "#00e5ff" }}>e</span>n</span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6">
          <a href="/primeiro-contrato" lang="pt-PT" className="text-sm transition-colors duration-150 hover:text-white" style={{ color: "#999" }}>
            Currículos e primeiro estágio
          </a>
          <a href="/leiloes-portugal" lang="pt-PT" className="text-xs transition-colors duration-150 hover:text-white" style={{ color: "#999" }}>
            Leilões em Portugal
          </a>
          <a href="/auctions-portugal" lang="en" className="text-xs transition-colors duration-150 hover:text-white" style={{ color: "#999" }}>
            Auctions in Portugal
          </a>
          {(["privacyPolicy", "termsOfService", "security"] as const).map(
            (key) => (
              <a
                key={key}
                href="#"
                className="text-xs transition-colors duration-150 hover:text-white"
                style={{ color: "#444" }}
              >
                {t(key)}
              </a>
            )
          )}
        </nav>

        <p className="text-[11px]" style={{ color: "#333" }}>
          {t("footer").replace("{year}", String(new Date().getFullYear()))}
        </p>
      </footer>
    </div>
  )
}

export default function Home() {
  return (
    <Suspense fallback={<HomeView t={(key) => translations.en[key] ?? key} />}>
      <HomeContent />
    </Suspense>
  );
}
