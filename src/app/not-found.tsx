import type { Metadata } from "next";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Section>
      <Eyebrow className="mb-3">404</Eyebrow>
      <h1 className="text-3xl font-semibold text-white">Page not found</h1>
      <p className="mt-3 text-slate-400">This page doesn&apos;t exist or has moved.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Back to Compound</Link>
        <Link href="/demo" className="btn-ghost">Run the demo</Link>
      </div>
    </Section>
  );
}
