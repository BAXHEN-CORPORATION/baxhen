import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock3,
  Eye,
  FilePenLine,
  KeyRound,
  LockKeyhole,
  RefreshCw,
  ShieldCheck,
  UploadCloud,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Baxhen Cut Engine — YouTube Publishing & Analytics",
  description:
    "Baxhen Cut Engine helps channel owners publish and manage YouTube videos and analyze channel and video performance.",
  alternates: { canonical: "https://www.baxhen.com/cut-engine" },
  openGraph: {
    title: "Baxhen Cut Engine",
    description:
      "Publish and manage YouTube videos, then understand channel performance in one focused workspace.",
    type: "website",
    url: "https://www.baxhen.com/cut-engine",
  },
};

const capabilities = [
  {
    icon: UploadCloud,
    eyebrow: "Publish",
    title: "Send videos with intent",
    text: "Choose the video, thumbnail, title, description, tags, schedule, and visibility before anything is sent to your channel.",
  },
  {
    icon: FilePenLine,
    eyebrow: "Manage",
    title: "Keep metadata organized",
    text: "Review supported channel and video information and update publication details only when you expressly instruct the app.",
  },
  {
    icon: BarChart3,
    eyebrow: "Analyze",
    title: "Understand performance",
    text: "See views, watch time, average view duration, audience retention, engagement, and subscriber activity in clear reports.",
  },
] as const;

const workflow = [
  {
    number: "01",
    title: "Connect your channel",
    text: "Sign in with Google OAuth and review the requested permissions before granting access.",
  },
  {
    number: "02",
    title: "Choose the action",
    text: "Prepare a publication or open analytics for the YouTube channel you authorized.",
  },
  {
    number: "03",
    title: "Stay in control",
    text: "Confirm publishing decisions, review results, or revoke access from your Google Account at any time.",
  },
] as const;

const dataUse = [
  {
    title: "Google Account identity",
    access: "Account ID, name, email address, and profile picture when available.",
    purpose: "Authenticate you and connect the correct account and channel.",
  },
  {
    title: "YouTube channel and video data",
    access: "Channel and video IDs, titles, descriptions, thumbnails, tags, categories, status, and visibility.",
    purpose: "Display, publish, and manage the content you select.",
  },
  {
    title: "YouTube Analytics data",
    access: "Views, watch time, duration, retention, likes, comments, and subscriber activity.",
    purpose: "Create read-only performance reports for your own channel and videos.",
  },
  {
    title: "Authorization and submitted content",
    access: "OAuth tokens plus videos, thumbnails, metadata, and scheduling choices you provide.",
    purpose: "Maintain the authorized connection and carry out your requested publication.",
  },
] as const;

const safeguards = [
  "Publishing and metadata changes require your instruction.",
  "Analytics access is used to report on the channel you authorized.",
  "Baxhen Cut Engine never receives or stores your Google password.",
  "Google and YouTube user data is not sold or used for advertising.",
  "You can revoke authorization from your Google Account at any time.",
] as const;

const faqs = [
  {
    question: "What is Baxhen Cut Engine?",
    answer:
      "It is a workflow application for YouTube channel owners who want to publish and manage videos and understand performance statistics from one focused workspace.",
  },
  {
    question: "Does it publish without my approval?",
    answer:
      "No. A publication or supported metadata change must be initiated or confirmed by you. The app shows the affected channel, content, and visibility choice before publishing.",
  },
  {
    question: "Can I disconnect my Google Account?",
    answer:
      "Yes. You can revoke access through your Google Account permissions at any time and request deletion of stored app data as described in the Privacy Policy.",
  },
  {
    question: "Is this a Google or YouTube product?",
    answer:
      "No. Baxhen Cut Engine is an independent product developed by Baxhen Corporation. It is not sponsored, endorsed, or operated by Google or YouTube.",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Baxhen Cut Engine",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: "https://www.baxhen.com/cut-engine",
  description:
    "A web application for publishing and managing YouTube videos and analyzing channel and video performance.",
  creator: {
    "@type": "Organization",
    name: "Baxhen Corporation",
    legalName: "LEONARDO REBOUCAS BATISTA & CIA LTDA",
    url: "https://www.baxhen.com",
  },
};

export default function BaxhenCutEnginePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#080d10] text-[#edf6f8]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <header className="sticky top-0 z-50 border-b border-[#1c2b31] bg-[#080d10]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
          <Link href="/cut-engine" className="flex min-h-11 items-center gap-3" aria-label="Baxhen Cut Engine home">
            <img src="/cut-engine-logo.svg" alt="" className="size-10 rounded-xl" />
            <span className="text-sm font-semibold tracking-tight sm:text-base">Baxhen Cut Engine</span>
          </Link>

          <nav className="hidden items-center gap-7 text-xs font-medium text-[#9db0b7] md:flex" aria-label="Main navigation">
            <a href="#purpose" className="transition-colors hover:text-white">Purpose</a>
            <a href="#how-it-works" className="transition-colors hover:text-white">How it works</a>
            <a href="#data-use" className="transition-colors hover:text-white">Data use</a>
          </nav>

          <Link
            href="/cut-engine/privacy"
            className="flex min-h-11 items-center rounded-full border border-[#2a424b] px-4 text-xs font-semibold text-[#9eeaff] transition-colors hover:border-[#6edcf5] hover:text-white"
          >
            Privacy Policy
          </Link>
        </div>
      </header>

      <main>
        <section className="relative px-5 pb-20 pt-16 md:px-10 md:pb-28 md:pt-24">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(0,212,255,0.12),transparent_34%),radial-gradient(circle_at_10%_70%,rgba(60,125,255,0.07),transparent_28%)]" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-20">
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#29414a] bg-[#101a1f] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.17em] text-[#85def3]">
                <span className="size-1.5 rounded-full bg-[#00d4ff] shadow-[0_0_14px_#00d4ff]" />
                YouTube publishing and analytics
              </div>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Your channel workflow, <span className="text-[#6edcf5]">under control.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-[#9db0b7] md:text-lg md:leading-8">
                <strong className="font-semibold text-white">Baxhen Cut Engine</strong> helps YouTube channel owners publish and manage videos, then analyze channel and video performance through data from the YouTube API Services.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="#how-it-works"
                  className="flex min-h-12 items-center gap-2 rounded-full bg-[#00d4ff] px-6 text-sm font-bold text-[#002b35] transition-opacity hover:opacity-85"
                >
                  See how it works <ArrowRight aria-hidden="true" size={17} />
                </a>
                <Link
                  href="/cut-engine/privacy"
                  className="flex min-h-12 items-center rounded-full border border-[#2a424b] px-6 text-sm font-semibold text-[#d8e7ea] transition-colors hover:border-[#6edcf5]"
                >
                  How we handle data
                </Link>
              </div>
              <p className="mt-6 max-w-xl text-xs leading-5 text-[#6f838a]">
                Independent software by Baxhen Corporation. Not sponsored, endorsed, or operated by Google or YouTube.
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-8 rounded-full bg-[#00d4ff]/8 blur-3xl" />
              <div className="relative overflow-hidden rounded-3xl border border-[#29414a] bg-[#0d1519] shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
                <div className="flex items-center justify-between border-b border-[#203138] px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img src="/cut-engine-logo.svg" alt="" className="size-9 rounded-lg" />
                    <div>
                      <p className="text-xs font-semibold">Baxhen Cut Engine</p>
                      <p className="mt-0.5 text-[10px] text-[#6f838a]">Channel workspace</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#113126] px-3 py-1.5 text-[10px] font-semibold text-[#74e7ae]">Connected</span>
                </div>
                <div className="grid gap-4 p-5 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#203138] bg-[#111c21] p-5 sm:col-span-2">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6edcf5]">Ready to publish</p>
                        <p className="mt-3 text-base font-semibold">The next story is ready</p>
                        <p className="mt-1.5 text-xs text-[#7e9299]">Public · Scheduled for 18:00</p>
                      </div>
                      <div className="flex size-11 items-center justify-center rounded-xl bg-[#00d4ff]/10 text-[#6edcf5]">
                        <UploadCloud aria-hidden="true" size={21} />
                      </div>
                    </div>
                    <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#23343b]">
                      <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#00d4ff] to-[#3c7dff]" />
                    </div>
                    <div className="mt-3 flex justify-between text-[10px] text-[#61757d]">
                      <span>Metadata reviewed</span><span>78%</span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#203138] bg-[#111c21] p-5">
                    <Eye aria-hidden="true" size={18} className="text-[#6edcf5]" />
                    <p className="mt-5 text-3xl font-semibold tracking-tight">128.4K</p>
                    <p className="mt-1 text-[11px] text-[#748890]">Video views</p>
                    <p className="mt-4 text-[10px] font-medium text-[#74e7ae]">+18.2% this period</p>
                  </div>
                  <div className="rounded-2xl border border-[#203138] bg-[#111c21] p-5">
                    <Clock3 aria-hidden="true" size={18} className="text-[#6edcf5]" />
                    <p className="mt-5 text-3xl font-semibold tracking-tight">6.8K</p>
                    <p className="mt-1 text-[11px] text-[#748890]">Watch hours</p>
                    <p className="mt-4 text-[10px] font-medium text-[#74e7ae]">+11.7% this period</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#17262c] bg-[#0b1216] px-5 py-7 md:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 text-xs text-[#91a5ac] md:grid-cols-4">
            {["User-directed publishing", "Read-only analytics", "Google OAuth 2.0", "Revocable access"].map((item) => (
              <div key={item} className="flex items-center gap-2.5">
                <Check aria-hidden="true" size={15} className="shrink-0 text-[#6edcf5]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="purpose" className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6edcf5]">Purpose and functionality</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Built for the work around every upload.</h2>
              <p className="mt-5 text-base leading-7 text-[#91a5ac]">Baxhen Cut Engine brings publication controls and performance reporting together so channel owners can make deliberate decisions without losing visibility.</p>
            </div>
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {capabilities.map(({ icon: Icon, eyebrow, title, text }) => (
                <article key={title} className="rounded-2xl border border-[#203138] bg-[#0e171b] p-7 md:p-8">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-[#00d4ff]/10 text-[#6edcf5]">
                    <Icon aria-hidden="true" size={21} />
                  </div>
                  <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.17em] text-[#6edcf5]">{eyebrow}</p>
                  <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                  <p className="mt-4 text-sm leading-6 text-[#84989f]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-y border-[#17262c] bg-[#0b1216] px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6edcf5]">How it works</p>
                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Authorization with a clear purpose.</h2>
                <p className="mt-5 text-base leading-7 text-[#91a5ac]">The app requests Google and YouTube data only to provide the feature you choose. Google shows the requested permissions before access is granted.</p>
              </div>
              <ol className="flex flex-col">
                {workflow.map((step) => (
                  <li key={step.number} className="grid grid-cols-[52px_1fr] gap-5 border-b border-[#203138] py-7 first:pt-0 last:border-0">
                    <span className="font-mono text-sm font-semibold text-[#6edcf5]">{step.number}</span>
                    <div>
                      <h3 className="text-lg font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-[#84989f]">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="data-use" className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6edcf5]">Google and YouTube user data</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">What the app accesses — and why.</h2>
              <p className="mt-5 text-base leading-7 text-[#91a5ac]">Transparency is part of the product. The following data is used only to authenticate you, publish or manage content at your direction, and show analytics for your authorized channel.</p>
            </div>

            <div className="mt-14 overflow-hidden rounded-2xl border border-[#203138]">
              <div className="hidden grid-cols-[0.85fr_1.25fr_1.25fr] gap-6 border-b border-[#203138] bg-[#111c21] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.15em] text-[#6f838a] md:grid">
                <span>Data category</span><span>What may be accessed</span><span>Purpose</span>
              </div>
              {dataUse.map((row) => (
                <div key={row.title} className="grid gap-4 border-b border-[#203138] bg-[#0d1519] px-6 py-7 last:border-0 md:grid-cols-[0.85fr_1.25fr_1.25fr] md:gap-6 md:px-7">
                  <h3 className="text-sm font-semibold text-white">{row.title}</h3>
                  <p className="text-sm leading-6 text-[#84989f]">{row.access}</p>
                  <p className="text-sm leading-6 text-[#a3b8be]">{row.purpose}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-[#2a4650] bg-[#0d1d22] p-6 text-sm leading-6 text-[#a9c0c6] md:p-7">
              <strong className="text-[#85def3]">What we do not access:</strong> Baxhen Cut Engine does not request your Google password or access Gmail, Google Drive, Google Calendar, contacts, or YouTube monetary reports.
            </div>
          </div>
        </section>

        <section className="border-y border-[#17262c] bg-[#0b1216] px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:gap-24">
            <div>
              <div className="flex size-12 items-center justify-center rounded-xl bg-[#00d4ff]/10 text-[#6edcf5]">
                <ShieldCheck aria-hidden="true" size={24} />
              </div>
              <h2 className="mt-7 text-4xl font-semibold tracking-[-0.04em]">Your channel remains yours.</h2>
              <p className="mt-5 text-base leading-7 text-[#91a5ac]">Access is limited to the functionality described on this page and in our Privacy Policy. You remain responsible for, and in control of, your content and channel.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/cut-engine/privacy" className="flex min-h-11 items-center gap-2 rounded-full bg-[#00d4ff] px-5 text-xs font-bold text-[#002b35]">Privacy Policy <ArrowRight aria-hidden="true" size={15} /></Link>
                <Link href="/cut-engine/terms" className="flex min-h-11 items-center rounded-full border border-[#2a424b] px-5 text-xs font-semibold">Terms of Service</Link>
              </div>
            </div>
            <ul className="flex flex-col gap-3">
              {safeguards.map((item, index) => {
                const icons = [UserCheck, BarChart3, LockKeyhole, ShieldCheck, RefreshCw];
                const Icon = icons[index];
                return (
                  <li key={item} className="flex items-start gap-4 rounded-xl border border-[#203138] bg-[#0e171b] p-5 text-sm leading-6 text-[#a3b8be]">
                    <Icon aria-hidden="true" size={18} className="mt-0.5 shrink-0 text-[#6edcf5]" />
                    <span>{item}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="px-5 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6edcf5]">Questions</p>
              <h2 className="mt-5 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Clear answers before you connect.</h2>
            </div>
            <div className="mt-14 flex flex-col gap-3">
              {faqs.map((item) => (
                <details key={item.question} className="group rounded-2xl border border-[#203138] bg-[#0e171b] px-6 py-5 open:border-[#31515c]">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 text-sm font-semibold">
                    {item.question}
                    <span className="text-xl font-light text-[#6edcf5] transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="max-w-3xl pb-2 pr-8 pt-3 text-sm leading-6 text-[#84989f]">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 pb-24 md:px-10 md:pb-32">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-[#2d4b55] bg-[radial-gradient(circle_at_80%_30%,rgba(0,212,255,0.15),transparent_38%),#0e1a1f] px-7 py-12 md:px-14 md:py-16">
            <div className="max-w-3xl">
              <div className="flex items-center gap-4">
                <img src="/cut-engine-logo.svg" alt="Baxhen Cut Engine logo" className="size-14 rounded-2xl" />
                <p className="text-sm font-semibold">Baxhen Cut Engine</p>
              </div>
              <h2 className="mt-8 text-4xl font-semibold tracking-[-0.04em] md:text-5xl">Publish deliberately. Learn continuously.</h2>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#9db0b7]">A focused workspace for YouTube publishing, supported video management, and channel performance analysis.</p>
              <a href="mailto:privacy@baxhen.com?subject=Baxhen%20Cut%20Engine" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#00d4ff] px-6 text-sm font-bold text-[#002b35]">Contact Baxhen <ArrowRight aria-hidden="true" size={17} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#17262c] bg-[#060a0c] px-5 py-10 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src="/cut-engine-logo.svg" alt="" className="size-9 rounded-lg" />
            <div>
              <p className="text-sm font-semibold">Baxhen Cut Engine</p>
              <p className="mt-1 text-[10px] text-[#5e7279]">A Baxhen Corporation product</p>
            </div>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-[#84989f]" aria-label="Legal navigation">
            <Link href="/cut-engine/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/cut-engine/terms" className="hover:text-white">Terms of Service</Link>
            <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer" className="hover:text-white">YouTube Terms</a>
            <a href="mailto:privacy@baxhen.com" className="hover:text-white">Contact</a>
          </nav>
          <p className="max-w-sm text-[10px] leading-5 text-[#52656c] md:text-right">© 2026 LEONARDO REBOUCAS BATISTA &amp; CIA LTDA. Baxhen Corporation is a trade name.</p>
        </div>
      </footer>
    </div>
  );
}
