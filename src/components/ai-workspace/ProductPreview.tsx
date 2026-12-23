import Image from "next/image";
import { ClipboardList, History, ImagePlus, LayoutDashboard, PenLine, ScanSearch, Send } from "lucide-react";
import { Sparkle, WhatsAppIcon } from "./ui";

/**
 * Illustration of the planned workspace screen, built from HTML so it stays sharp and
 * light. It is decorative (hidden from assistive technology) and labelled as a preview.
 */
export default function ProductPreview() {
  const nav = [
    { label: "Home", Icon: LayoutDashboard, active: true },
    { label: "Content Studio", Icon: PenLine },
    { label: "SEO Audit & Fix Pack", Icon: ScanSearch },
    { label: "Image & Ad Creative", Icon: ImagePlus },
    { label: "History", Icon: History },
  ];
  const cards = [
    { title: "Write content", text: "Blog, ads, emails", Icon: PenLine },
    { title: "Audit my SEO", text: "Paste a page address", Icon: ScanSearch },
    { title: "Create ad images", text: "Sized for every channel", Icon: ImagePlus },
  ];

  return (
    <figure className="relative mx-auto w-full max-w-[620px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] opacity-70 blur-3xl"
        style={{
          background:
            "radial-gradient(60% 60% at 20% 20%, rgba(218,85,252,0.35), transparent 70%), radial-gradient(60% 60% at 85% 80%, rgba(0,206,253,0.35), transparent 70%)",
        }}
      />

      <div
        aria-hidden="true"
        className="overflow-hidden rounded-[28px] border border-white/80 bg-white/70 shadow-[0_40px_90px_-34px_rgba(73,61,245,0.45)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-(--color-line)/70 bg-white/60 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b6b]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc94d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3ed17f]" />
          <span className="ml-3 font-label text-[11px] uppercase tracking-[0.12em] text-aw-muted">AI Workspace</span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-aw-green px-3 py-1 text-[11px] font-semibold text-white">
            <WhatsAppIcon className="h-3 w-3" />
            Need a human?
          </span>
        </div>

        <div className="grid min-h-[360px] sm:grid-cols-[176px_1fr]">
          <aside className="hidden flex-col gap-1 border-r border-(--color-line)/70 bg-white/55 p-3 sm:flex">
            <div className="mb-2 flex items-center gap-2 px-1.5 py-1">
              <Image src="/images/ai-workspace/cm-mark.png" alt="" width={24} height={24} className="h-6 w-6" />
              <span className="font-display text-[13px] font-semibold text-(--color-ink)">Workspace</span>
            </div>
            {nav.map(({ label, Icon, active }) => (
              <div
                key={label}
                className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-[12px] font-medium ${
                  active ? "bg-white text-(--color-ink) shadow-[0_6px_16px_-10px_rgba(73,61,245,0.5)]" : "text-aw-ink-soft"
                }`}
              >
                <Icon size={15} strokeWidth={1.9} />
                <span className="truncate">{label}</span>
              </div>
            ))}
            <div className="mt-auto rounded-2xl border border-aw-green/25 bg-aw-green/10 p-3">
              <div className="flex items-center gap-1.5 text-[12px] font-semibold text-aw-green">
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Need a human?
              </div>
              <p className="mt-1 text-[11px] leading-snug text-aw-ink-soft">One tap on any screen.</p>
            </div>
          </aside>

          <div className="flex flex-col items-center justify-center gap-5 px-5 py-8">
            <div className="relative">
              <span className="absolute inset-0 scale-150 rounded-full bg-aw-violet/25 blur-2xl" />
              <span className="relative block">
                <Sparkle size={52} id="aw-preview-sparkle" />
              </span>
            </div>
            <p className="text-center font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">
              What would you like to do?
            </p>
            <div className="grid w-full max-w-[420px] grid-cols-3 gap-2.5">
              {cards.map(({ title, text, Icon }) => (
                <div key={title} className="rounded-2xl border border-(--color-line) bg-white/85 p-3">
                  <Icon size={16} className="text-aw-indigo" strokeWidth={1.9} />
                  <p className="mt-2 text-[12px] font-semibold leading-tight text-(--color-ink)">{title}</p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-aw-muted">{text}</p>
                </div>
              ))}
            </div>
            <div className="flex w-full max-w-[420px] items-center gap-2 rounded-full border border-(--color-line) bg-white/90 py-1.5 pl-4 pr-1.5 shadow-[0_10px_24px_-18px_rgba(73,61,245,0.5)]">
              <ClipboardList size={14} className="text-aw-muted" />
              <span className="flex-1 truncate text-[12px] text-aw-muted">Describe what you need…</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-(--color-ink) text-white">
                <Send size={13} />
              </span>
            </div>
          </div>
        </div>
      </div>

      <figcaption className="mt-4 text-center text-[13px] text-aw-muted">
        Early access preview. Screens may change.
      </figcaption>
    </figure>
  );
}
