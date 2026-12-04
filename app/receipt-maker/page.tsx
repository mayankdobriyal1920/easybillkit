import DocumentEditor from "@/components/editor/DocumentEditor";
import AdSlot from "@/components/ads/AdSlot";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Receipt Maker", description: "Create and download a receipt PDF in your browser.", path: "/receipt-maker" });

export default function ReceiptMakerPage() {
  return (
    <>
      <section className="max-w-6xl mx-auto px-4 py-6">
        <DocumentEditor type="receipt" />
      </section>
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <AdSlot className="glass-card p-4" />
      </section>
    </>
  );
}