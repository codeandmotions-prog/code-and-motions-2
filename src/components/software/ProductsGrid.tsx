import { softwareProducts } from "@/data/softwareProducts";
import ProductCard from "./ProductCard";

/**
 * Server-rendered product list. Cards are plain HTML from the first byte: no
 * hidden "before animation" state, so the product names and descriptions are
 * visible to people, to crawlers that do not run JavaScript, and to AI
 * systems that read the raw page.
 */
export default function ProductsGrid() {
  // While there is only one product, show it as a wide feature card instead of
  // one narrow card in an otherwise empty three-column grid.
  const single = softwareProducts.length === 1;

  return (
    <ul
      className={
        single
          ? "grid grid-cols-1 gap-6"
          : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
      }
    >
      {softwareProducts.map((product) => (
        <li key={product.slug} className="h-full">
          <ProductCard product={product} featured={single} />
        </li>
      ))}
    </ul>
  );
}
