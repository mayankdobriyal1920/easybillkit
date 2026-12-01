import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Contact", description: "Contact EasyBillKit Studio.", path: "/contact" });

export default function ContactPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      <div className="glass-card p-5 space-y-3 text-sm text-muted">
        <h1 className="text-2xl font-bold text-green-950">Contact</h1>
        <p>For support, feedback, or corrections, email us:</p>
        <a href="mailto:hello@easybillkit.online" className="text-green-700 font-medium">hello@easybillkit.online</a>
        <p>Please include the document type and a description of the issue. We read every message and correct mistakes promptly.</p>
      </div>
    </section>
  );
}
