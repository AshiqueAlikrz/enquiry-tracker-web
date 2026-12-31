import type { Metadata } from "next";
import { AuthShell } from "@/components/layout/auth-shell";
import { PageHeading } from "@/components/layout/page-heading";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default function LoginPage() {
  return (
    <AuthShell statement="Every enquiry in one place, with a reply drafted for you.">
      <PageHeading title="Admin sign in" description="Sign in to read and answer enquiries." />
      <LoginForm />
    </AuthShell>
  );
}
