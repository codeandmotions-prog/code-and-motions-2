import { hubReasons } from "@/data/softwareHub";

export default function SoftwareWhy() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-(--color-surface-raised) px-6 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-[13px] font-semibold uppercase tracking-[0.14em] text-(--color-blue)">
            Why Code &amp; Motions
          </span>
          <h2
            id="why-heading"
            className="mt-4 text-[28px] font-extrabold tracking-[-0.01em] text-(--color-ink) sm:text-[34px]"
          >
            Why teams choose Code &amp; Motions software
          </h2>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {hubReasons.map((reason) => (
            <li key={reason.title} className="rounded-[24px] border border-(--color-line) bg-(--color-surface) p-7">
              <h3 className="text-[17px] font-bold text-(--color-ink)">{reason.title}</h3>
              <p className="mt-3 text-[14.5px] leading-relaxed text-(--color-ink-soft)">{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
