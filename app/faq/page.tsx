import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "FAQ", description: "Frequently asked questions about EasyBillKit invoice, estimate, and receipt maker.", path: "/faq" });

export default function FaqPage() {
  const faqs = [
    { q: "Is EasyBillKit free to use?", a: "Yes. You can create invoices, estimates, and receipts in your browser without an account. PDF export is available without watermarks for standard documents." },
    { q: "Do you store my invoice data?", a: "No. Everything runs in your browser. Documents and client data stay on your device unless you choose to export or print them." },
    { q: "Can I use it offline?", a: "Yes. After the first load, the core workflow works offline." },
    { q: "Does it calculate taxes automatically?", a: "No. Tax rates vary by jurisdiction and service. You enter the rate that applies to your business." },
    { q: "Is this accounting software?", a: "No. EasyBillKit creates documents. It does not track payments, reconcile accounts, or file taxes." },
    { q: "How do I report an error?", a: "Email hello@easybillkit.online with the document type and a description of the issue." },
  ];
  return (
    <section className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      <div className="glass-card p-5 space-y-2">
        <h1 className="text-2xl font-bold text-green-950">Frequently asked questions</h1>
        <p className="text-sm text-muted">Common questions about EasyBillKit.</p>
      </div>
      <div className="space-y-3">
        {faqs.map((f) => (
          <div key={f.q} className="glass-card p-5">
            <p className="font-medium text-text text-sm">{f.q}</p>
            <p className="text-sm text-muted mt-1">{f.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
