import { jetbrainsMono, spaceGrotesk } from "@/fonts";

/**
 * Loads the AI Workspace fonts for this route only. The wrapper uses "contents" so it adds no
 * box of its own; it only passes the font variables down to the page.
 */
export default function AiWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} contents`}>{children}</div>;
}
