import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Methodology", description: "How EasyBillKit calculates totals, taxes, and discounts.", path: "/methodology" });

export default function MethodologyPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 py-6 space-y-4">
      <div className="glass-card p-5 space-y-3 text-sm text-muted">
        <h1 className="text-2xl font-bold text-green-950">Methodology</h1>
        <p>EasyBillKit performs arithmetic in your browser. Line totals are quantity times unit price. Subtotals sum line totals. Discounts apply to the subtotal. Tax applies to the discounted subtotal unless you choose otherwise. Totals are the sum of discounted subtotal plus tax minus payments recorded.</p>
        <p>All values are entered by you. No market prices, tax rules, or legal determinations are provided. You are responsible for verifying taxability and compliance in your jurisdiction.</p>
        <p>Documents are generated client-side and can be exported as PDF. No data is transmitted to a server by the basic workflow.</p>
      </div>
    </section>
  );
}
