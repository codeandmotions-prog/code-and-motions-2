import type { Metadata } from "next";
import AuthCard from "@/components/ai-workspace/auth/AuthCard";
import AuthLayout from "@/components/ai-workspace/auth/AuthLayout";

// Account screens are not search landing pages: keep them out of the index.
export const metadata: Metadata = {
  title: "Reset your AI Workspace password",
  description: "Reset the password for your Code & Motions AI Workspace account.",
  alternates: { canonical: "/ai-workspace/forgot-password" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <AuthLayout>
      <AuthCard initialView="forgot" />
    </AuthLayout>
  );
}
