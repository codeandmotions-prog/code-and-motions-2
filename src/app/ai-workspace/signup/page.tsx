import type { Metadata } from "next";
import AuthCard from "@/components/ai-workspace/auth/AuthCard";
import AuthLayout from "@/components/ai-workspace/auth/AuthLayout";

// Account screens are not search landing pages: keep them out of the index.
export const metadata: Metadata = {
  title: "Create your AI Workspace account",
  description: "Join the Code & Motions AI Workspace early-access list: content, SEO audits and ad images with a real human on WhatsApp.",
  alternates: { canonical: "/ai-workspace/signup" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <AuthLayout>
      <AuthCard initialView="signup" />
    </AuthLayout>
  );
}
