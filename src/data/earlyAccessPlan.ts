/**
 * The Early Access plan: the one place with its numbers on the website.
 * (The dashboard keeps the same numbers in its own file, src/lib/plan.ts in the AI Workspace app. Keep the two in step.)
 *
 * Only this plan is final. Prices and packages for paid plans are "announced at launch" (see src/data/aiWorkspace.ts);
 * no paid tier is shown or invented here.
 */

export const earlyAccessPlan = {
  name: "Early Access plan",
  url: "https://codeandmotions.com/pricing",
  path: "/pricing",
  /** Date the plan copy was last changed. */
  lastUpdated: { iso: "2026-12-26", display: "26 December 2026" },
  /** Resets every 24 hours. */
  daily: [
    { id: "replies", label: "15 AI text replies a day", detail: "Written answers from any service in the workspace.", soon: false },
    { id: "images", label: "Image generation: 5 images a day", detail: "Switches on after the first release, once image generation is connected.", soon: true },
  ],
  /** Resets every 10 days. */
  tenDay: [
    {
      id: "video",
      label: "Raw video to short-form (Shorts and Reels)",
      detail: "Upload up to 3 minutes of raw footage. Real human experts edit it into a short-form video and deliver it within 2 hours.",
      human: true,
    },
    { id: "audit", label: "Website audit", detail: "1 audit that shows 3 real errors or improvements. Analysis only, no fixes on Early Access.", human: false },
    { id: "ad", label: "Ad creative", detail: "1 creative for Facebook, Instagram, LinkedIn or Google Ads.", human: false },
    { id: "code", label: "Code generation", detail: "1 to 2 pages of code for any website, app or software.", human: false },
    { id: "homepage", label: "Home page design", detail: "1 home page for any type of website.", human: false },
    { id: "research", label: "Product research", detail: "3 products researched.", human: false },
  ],
  included: [
    { id: "human", label: "A direct line to a real human expert", detail: "Message a person on WhatsApp whenever the AI is not enough." },
    { id: "status", label: "A clear status on video tasks", detail: "For example: \u201CIn progress: delivered within 2 hours by our team.\u201D Image tasks get the same once image generation opens." },
  ],
} as const;

/** The same facts as short sentences, used in the FAQ and in the structured data. Keep in step with the lists above. */
export const earlyAccessSummary =
  "15 AI text replies every 24 hours and, every 10 days, one website audit showing 3 real errors or improvements, one ad creative, 1 to 2 pages of code, one home page design, 3 products researched and one raw video edited into a short-form video by real human experts within 2 hours.";
