import type { ReactNode } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StickyHelp from "../StickyHelp";

/**
 * The frame of every AI Workspace section page: one JSON-LD graph, the header, the page, the floating "Need a human?" button and the footer.
 */
export default function PageShell({ graph, children }: { graph: object; children: ReactNode }) {
  // "<" is escaped so that nothing inside the data can close the script tag.
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <StickyHelp />
      <Footer />
    </>
  );
}
