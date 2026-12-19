import Link from "next/link";
import { softwareProducts } from "@/data/softwareProducts";

/**
 * A compact, same-columns-for-every-product summary. Plain HTML table so people
 * can compare at a glance and so the facts are easy for search and AI systems
 * to read. Trial and pricing columns appear only once at least one product has
 * confirmed values.
 */
export default function SoftwareAtAGlance() {
  const showTrial = softwareProducts.some((product) => product.trialSummary);
  const showPricing = softwareProducts.some((product) => product.pricingSummary);

  return (
    <div className="mt-14">
      <h3 className="text-[20px] font-bold text-(--color-ink)">Software at a glance</h3>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-(--color-line) bg-white">
        <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
          <caption className="sr-only">
            Code &amp; Motions software products compared by what they do, who they are for and platform
          </caption>
          <thead className="bg-(--color-surface) text-[12.5px] uppercase tracking-[0.08em] text-(--color-ink-soft)">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">Product</th>
              <th scope="col" className="px-5 py-3 font-semibold">What it does</th>
              <th scope="col" className="px-5 py-3 font-semibold">Best for</th>
              <th scope="col" className="px-5 py-3 font-semibold">Platform</th>
              {showTrial && <th scope="col" className="px-5 py-3 font-semibold">Free trial</th>}
              {showPricing && <th scope="col" className="px-5 py-3 font-semibold">Pricing</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-(--color-line) text-(--color-ink-soft)">
            {softwareProducts.map((product) => (
              <tr key={product.slug}>
                <th scope="row" className="px-5 py-4 align-top font-semibold text-(--color-ink)">
                  <Link href={`/software/${product.slug}`} className="underline-offset-4 hover:underline">
                    {product.name}
                  </Link>
                  <span className="mt-0.5 block text-[12.5px] font-normal text-(--color-ink-soft)">
                    {product.category}
                  </span>
                </th>
                <td className="px-5 py-4 align-top">{product.whatItDoes}</td>
                <td className="px-5 py-4 align-top">{product.bestFor}</td>
                <td className="px-5 py-4 align-top">{product.platformLabel}</td>
                {showTrial && <td className="px-5 py-4 align-top">{product.trialSummary ?? "See product page"}</td>}
                {showPricing && <td className="px-5 py-4 align-top">{product.pricingSummary ?? "See product page"}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
