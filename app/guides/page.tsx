import { guides } from "@/data/guides";
import Link from "next/link";
import AdSlot from "@/components/ads/AdSlot";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Invoice Guides", description: "Practical invoice templates and guidance for freelancers and service businesses.", path: "/guides" });

export default function GuidesIndex() {
  return (
    <section className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div className="glass-card p-5 space-y-2">
        <h1 className="text-2xl font-bold text-green-950">Invoice guides</h1>
        <p className="text-sm text-muted">
          Practical, industry-specific invoice templates with common fields, tips, worked examples and FAQs.
          Each guide links to the invoice generator so you can start from a sensible structure.
        </p>
      </div>
      <AdSlot className="glass-card p-4" />
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(guides).map(([slug, g]) => (
          <Link
            key={slug}
            href={`/guides/${slug === "freelance-designer" ? "freelance-designer-invoice" : `${slug}-invoice`}`}
            className="glass-card p-5 hover:bg-white/70 transition"
          >
            <h2 className="font-semibold text-green-950">{g.title}</h2>
            <p className="mt-1 text-sm text-muted">{g.intro}</p>
            <p className="mt-2 text-xs text-muted">Who it&apos;s for: {g.who}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
