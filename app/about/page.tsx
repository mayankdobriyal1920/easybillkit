import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "About", description: "About EasyBillKit invoice, estimate, and receipt maker.", path: "/about" });

export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      <div className="glass-card p-5 space-y-3 text-sm text-muted">
        <h1 className="text-2xl font-bold text-green-950">About EasyBillKit</h1>
        <p>EasyBillKit is a fast, clean, no-account invoice, estimate, and receipt maker for US freelancers and small service businesses. It runs in your browser and exports professional PDFs without watermarks on standard documents.</p>
        <p>Everything stays on your device. No account is required for the basic workflow, and no data is sent to a server. The tool is designed for speed and clarity, with sensible defaults and editable tax, discount, and payment fields.</p>
        <p>We do not provide accounting, tax, or legal advice. Taxability, compliance, and record-keeping are your responsibility. The tool performs arithmetic only.</p>
        <p>Contact: <a href="mailto:hello@easybillkit.online" className="text-green-700">hello@easybillkit.online</a></p>
      </div>
    </section>
  );
}
