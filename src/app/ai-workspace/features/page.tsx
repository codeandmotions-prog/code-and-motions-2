import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Cpu, Gauge, History, ImagePlus, MessageCircle, Palette, Paperclip, PenLine, ScanSearch, type LucideIcon } from "lucide-react";
import PageShell from "@/components/ai-workspace/pages/PageShell";
import { CtaBand, DataTable, ExploreMore, P, PageHero, QuickAnswers, Rich, Section, SourceLink, linkClass, plain } from "@/components/ai-workspace/pages/blocks";
import { Status, cardClass } from "@/components/ai-workspace/ui";
import { pageGraph, pageMetadata } from "@/lib/aiWorkspacePageSeo";

export const metadata: Metadata = pageMetadata("features");

const lead =
  "The Code & Motions AI Workspace has AI studios for content writing, SEO audits and ad creative, plus a shared brand profile, a searchable history, model choice and a WhatsApp button for human help. Work outside the studios, such as coding, store building, product research and video, goes to the Code & Motions team on request.";

type Kind = "now" | "next" | "request";

const features: { name: string; what: string; status: Kind }[] = [
  { name: "Content Studio", what: "Drafts blog posts, landing-page copy, product descriptions, social posts, emails and ad copy from a short brief.", status: "now" },
  { name: "SEO Audit & Fix Pack", what: "Reads a page you enter and returns a ranked problem list with ready-to-paste fixes.", status: "now" },
  { name: "Image & Ad Creative", what: "Makes ad images, social visuals and product scenes, with matching headline and copy variants.", status: "now" },
  { name: "Brand profile", what: "Saves what you sell, who for, your tone, banned words, colors and logo for every studio to use.", status: "now" },
  { name: "Model choice", what: "Leave it on Auto, or pick a model for the job.", status: "now" },
  { name: "History and files", what: "Keeps every draft, audit and image in one searchable place.", status: "now" },
  { name: "Web search, files and code", what: "Search the web, create files and write code inside the workspace.", status: "now" },
  { name: "File upload and analysis", what: "Upload PDFs, documents, spreadsheets and images for the AI to analyze.", status: "now" },
  { name: "Raw footage into shorts", what: "Up to 3 minutes of raw footage edited into a short-form video by human editors.", status: "now" },
  { name: "Send a task to the C&M Team", what: "When your AI usage is used up, send the same task to the team instead of waiting.", status: "now" },
  { name: "Human help on WhatsApp", what: "A button on every screen. A real person from Code & Motions joins the chat.", status: "now" },
  { name: "Usage windows", what: "A 6-hour session and a rolling 10-day allowance, with a clear pause message and a time when usage returns.", status: "now" },
  { name: "Work by our team", what: "Coding, website and Shopify building, product research, video and more, asked for inside the workspace or on WhatsApp.", status: "request" },
  { name: "Custom workflows", what: "Workflows built for your company by our team, through Code & Motions AI services.", status: "request" },
  { name: "Content calendar and repurposing", what: "A calendar for your posts, and one post turned into several formats.", status: "next" },
  { name: "Keyword volume data", what: "Search volume in the SEO audit, only if a data source is connected.", status: "next" },
  { name: "Background removal and bulk variations", what: "Remove image backgrounds and make many ad variations at once.", status: "next" },
  { name: "Team seats and shared brand profiles", what: "Several people and several client brands in one account, for agencies and teams.", status: "next" },
];

type Studio = {
  id: string;
  name: string;
  Icon: LucideIcon;
  gradient: string;
  intro: string;
  rows: { label: string; text: string; status?: Kind }[];
};

const studios: Studio[] = [
  {
    id: "content-studio",
    name: "Content Studio",
    Icon: PenLine,
    gradient: "linear-gradient(135deg,#DA55FC,#8731FA)",
    intro: "Turns a short brief into a finished draft in your voice.",
    rows: [
      { label: "Formats", text: "Blog posts, landing-page copy, product descriptions, social posts, emails and ad copy." },
      { label: "You give it", text: "The topic, the goal, the audience and the tone. Your brand profile fills in the rest." },
      { label: "You get back", text: "An editable draft, a suggested title and meta description for web content, and an export as a document." },
      { label: "Example jobs", text: "Four weeks of social posts for a local bakery in a friendly tone. Product descriptions for an online store in one consistent voice." },
      { label: "Keep in mind", text: "AI can state wrong facts or miss your tone. Read every draft, add what only you know, and edit before you publish." },
      { label: "Planned", text: "A content calendar, and repurposing one post into several formats.", status: "next" },
    ],
  },
  {
    id: "seo-audit-fix-pack",
    name: "SEO Audit & Fix Pack",
    Icon: ScanSearch,
    gradient: "linear-gradient(135deg,#493DF5,#256FFD)",
    intro: "Finds what holds one page back and hands you the fixes.",
    rows: [
      { label: "You give it", text: "The address of one page." },
      { label: "What it checks", text: "Titles, descriptions, headings, canonical tags, indexability, structured data, internal links, image text and how clearly the page answers a question." },
      { label: "You get back", text: "A ranked list of problems (high, medium, low) and a Fix Pack: new titles and descriptions, ready-to-paste structured data, a rewritten opening paragraph and FAQ drafts, each marked with where to paste it." },
      { label: "On the Free plan", text: "One audit every 10 days that shows 3 real errors or improvements found on your page. It is analysis only: the Free plan does not include the fixes." },
      { label: "Keep in mind", text: "It reads your page. It has no private ranking data and cannot promise rankings." },
      { label: "Planned", text: "Keyword volume data, only if a data source is connected.", status: "next" },
    ],
  },
  {
    id: "image-ad-creative",
    name: "Image & Ad Creative",
    Icon: ImagePlus,
    gradient: "linear-gradient(135deg,#256FFD,#00CEFD)",
    intro: "Makes ad visuals and the words to go with them.",
    rows: [
      { label: "You give it", text: "A short description of what you want. Your brand colors and logo come from the brand profile." },
      { label: "You get back", text: "A set of image options with matching headline and ad copy variants, resized for square, story and banner formats, ready to download." },
      { label: "Example job", text: "Five ad images and matching headlines for a new product, in three sizes." },
      { label: "Keep in mind", text: "Look at every image before you publish it, the same way you would check a designer's work." },
      { label: "Planned", text: "Background removal and bulk variations.", status: "next" },
    ],
  },
];

const shared: { Icon: LucideIcon; title: string; text: string }[] = [
  {
    Icon: Palette,
    title: "Brand profile",
    text: "Two minutes at the start: what you sell, who you sell to, your tone, the words you never use, your colors and your logo. Every studio starts from it, so your content, ads and audits stay in one voice.",
  },
  {
    Icon: Cpu,
    title: "Model choice",
    text: "Leave the model on Auto and the workspace picks one for the task, or choose one yourself. It runs on several leading AI models, so you do not manage separate provider accounts.",
  },
  {
    Icon: History,
    title: "History and files",
    text: "Every draft, audit and image is kept in one searchable place, with the request that produced it, so you can find it, reuse it or start again from it.",
  },
  {
    Icon: Paperclip,
    title: "Files, search and code",
    text: "Upload PDFs, documents, spreadsheets and images for the AI to analyze, search the web, create files and write code, without leaving the workspace.",
  },
  {
    Icon: Gauge,
    title: "Usage you can see coming",
    text: "Usage runs in a 6-hour session and a rolling 10-day allowance. When you reach a limit the chat says when it returns, and you can send the same task to the team. The [how it works page](/ai-workspace/how-it-works#limits) explains the windows.",
  },
  {
    Icon: MessageCircle,
    title: "Human help on every screen",
    text: "One WhatsApp button, and a real person from Code & Motions joins the chat. Our first-reply target is 5 minutes. They can fix the request, redo the result by hand or take the task over.",
  },
];

const teamWork: { area: string; what: string; who: string; href: string; label: string }[] = [
  {
    area: "Coding and software development",
    what: "Web apps, automations, internal tools, APIs and integrations.",
    who: "Our software team",
    href: "/services/software-development",
    label: "Software development",
  },
  {
    area: "Website and Shopify store building",
    what: "Store setup and theme customization, layouts, landing pages, product pages and WooCommerce to Shopify migration.",
    who: "Our Shopify and web team",
    href: "/services/shopify-development",
    label: "Shopify development",
  },
  {
    area: "Winning product research",
    what: "Product and niche ideas worth testing, market and audience angles, and a store-ready offer.",
    who: "Our team",
    href: "/services/shopify-development",
    label: "Shopify development",
  },
  {
    area: "Off-page and local SEO",
    what: "Off-page SEO and local SEO, next to the technical and on-page fixes the workspace audit finds.",
    who: "Our SEO team",
    href: "/services/seo",
    label: "SEO services",
  },
  {
    area: "Video and animation",
    what: "Explainer videos, 3D and product animation, whiteboard animation, and promo and corporate video.",
    who: "Our video team",
    href: "/services/video-animation",
    label: "Video and animation",
  },
  {
    area: "Brand graphics and identity",
    what: "Brand graphics and identity, beyond the ad images the studio makes.",
    who: "Our design team",
    href: "/services/graphic-design",
    label: "Graphic design",
  },
];

const quick = [
  {
    q: "Which features can I use at early access?",
    a: "The AI studios, the brand profile, model choice, history and files, file upload and analysis, web search, and the WhatsApp button are part of early access. Anything marked Coming next is planned but not built yet. The [table above](#all-features) lists each feature with its status.",
  },
  {
    q: "Can I choose which AI model writes my content?",
    a: "Yes. Leave the model on Auto and the workspace picks one for the task, or choose a model yourself for the job. The workspace runs on several leading AI models, so you never manage separate provider accounts.",
  },
  {
    q: "Which files can I upload for the AI to analyze?",
    a: "PDFs, documents, spreadsheets and images. The AI reads them and uses what they contain in its answer, so you can ask about a report, a price list or a screenshot.",
  },
  {
    q: "What is the difference between an AI studio and a team request?",
    a: "An AI studio works straight away on a job it covers, such as a draft, an audit or a set of ad images. A team request goes to a person at Code & Motions, for work such as coding, store building, product research and video. You ask for both in the same workspace, or on WhatsApp.",
  },
];

export default function FeaturesPage() {
  const graph = pageGraph({
    key: "features",
    faq: quick.map((f) => ({ q: f.q, a: plain(f.a) })),
    extra: [
      {
        "@type": "ItemList",
        "@id": "https://codeandmotions.com/ai-workspace/features#feature-list",
        name: "Features of the Code & Motions AI Workspace",
        itemListElement: features.map((f, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "Thing", name: f.name, description: f.what },
        })),
      },
    ],
  });

  return (
    <PageShell graph={graph}>
      <PageHero
        pageKey="features"
        eyebrow="Features"
        title={
          <>
            <span className="bg-linear-to-r from-[#CF4BF7] via-aw-violet to-aw-blue bg-clip-text text-transparent">AI Workspace features</span>: content, SEO audits,
            ad images and human help
          </>
        }
        lead={lead}
        facts={[
          { label: "AI studios", value: "Content Studio, SEO Audit & Fix Pack, Image & Ad Creative" },
          { label: "Shared tools", value: "Brand profile, history and files, model choice, file upload and analysis" },
          { label: "Done by our team", value: "Coding, Shopify and websites, product research, off-page and local SEO, video, brand graphics" },
          { label: "Human help", value: "A WhatsApp button on every screen" },
          {
            label: "Status tags",
            value: (
              <span className="flex flex-wrap gap-2">
                <Status kind="now" />
                <Status kind="next" />
                <Status kind="request" />
              </span>
            ),
          },
        ]}
        toc={[
          { id: "all-features", label: "Every feature" },
          { id: "studios", label: "The AI studios" },
          { id: "shared", label: "Shared tools" },
          { id: "team-work", label: "Work by our team" },
          { id: "quick-answers", label: "Quick answers" },
        ]}
      />

      <Section
        id="all-features"
        eyebrow="Every feature"
        title="Every feature of the AI Workspace and its status"
        lead="Each feature is tagged: At early access means it is part of the first release, Coming next means it is planned, and On request means our team does it for you."
      >
        <DataTable
          caption="Features of the Code & Motions AI Workspace, with what each does and its status"
          corner="Feature"
          columns={[{ label: "What it does" }, { label: "Status" }]}
          rows={features.map((f) => ({ label: f.name, cells: [f.what, <Status key="s" kind={f.status} />] }))}
        />
      </Section>

      <Section
        id="studios"
        eyebrow="The AI studios"
        title="What each AI studio takes in and gives back"
        lead="A studio is a short form and a finished result. Here is what goes in, what comes out, and what to keep in mind."
        tone="wash"
      >
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {studios.map(({ id, name, Icon, gradient, intro, rows }) => (
            <article key={id} id={id} className={`${cardClass} scroll-mt-28 flex flex-col`}>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white" style={{ background: gradient }}>
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-display text-[24px] font-semibold tracking-[-0.02em] text-(--color-ink)">{name}</h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-aw-ink-soft">{intro}</p>
              <dl className="mt-5 flex flex-1 flex-col gap-4 border-t border-(--color-line) pt-5">
                {rows.map((r) => (
                  <div key={r.label}>
                    <dt className="flex flex-wrap items-center gap-2">
                      <span className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-aw-muted">{r.label}</span>
                      {r.status && <Status kind={r.status} />}
                    </dt>
                    <dd className="mt-1 text-[15.5px] leading-[1.65] text-aw-ink-soft">{r.text}</dd>
                  </div>
                ))}
              </dl>
              {id === "seo-audit-fix-pack" && (
                <p className="mt-5 border-t border-(--color-line) pt-4 text-[14.5px] leading-[1.6] text-aw-ink-soft">
                  Google says standard SEO practice applies to its AI search features, so the audit looks at the same basics.{" "}
                  <SourceLink href="https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search">Google&rsquo;s AI search guidance</SourceLink>
                </p>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section
        id="shared"
        eyebrow="Shared tools"
        title="What every studio shares"
        lead="These parts work the same way in every studio, so you set them up once."
      >
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shared.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-(--color-line) bg-aw-wash p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-aw-indigo shadow-sm">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-[19px] font-semibold tracking-[-0.01em] text-(--color-ink)">{title}</h3>
              <p className="mt-2 text-[15.5px] leading-[1.65] text-aw-ink-soft">
                <Rich text={text} />
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="team-work"
        eyebrow="Work by our team"
        title="What the Code & Motions team does for you"
        lead="The studios cover everyday jobs. For bigger work, a person from Code & Motions picks it up, and you ask for it inside the workspace or on WhatsApp."
        tone="wash"
      >
        <DataTable
          caption="Work done by the Code & Motions team on request, by service area"
          corner="Service area"
          columns={[{ label: "What you can ask for" }, { label: "Who does it" }, { label: "Learn more" }]}
          rows={teamWork.map((t) => ({
            label: t.area,
            cells: [
              t.what,
              t.who,
              <Link key="l" href={t.href} className={`${linkClass} inline-flex items-center gap-1.5`}>
                {t.label}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>,
            ],
          }))}
        />
        <P>
          Prices and turnaround times for team work are announced at launch, and nothing on this page promises a result. To ask a question first,{" "}
          <Link href="/contact" className={linkClass}>contact Code &amp; Motions</Link> or message a person on WhatsApp.
        </P>
      </Section>

      <QuickAnswers items={quick} />
      <ExploreMore current="features" />
      <CtaBand />
    </PageShell>
  );
}
