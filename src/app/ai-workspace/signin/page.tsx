import type { Metadata } from "next";
import AuthCard from "@/components/ai-workspace/auth/AuthCard";
import AuthLayout from "@/components/ai-workspace/auth/AuthLayout";

// Account screens are not search landing pages: keep them out of the index.
export const metadata: Metadata = {
  title: "Sign in to the AI Workspace",
  description: "Sign in to your Code & Motions AI Workspace.",
  alternates: { canonical: "/ai-workspace/signin" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <AuthLayout>
      <AuthCard initialView="signin" />
    </AuthLayout>
  );
}
