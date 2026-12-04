import GuidePage from "@/components/content/GuidePage";
import { guides } from "@/data/guides";
import { guideMetadata } from "@/lib/guideMetadata";

export const metadata = guideMetadata("freelance-designer");

export default function Page() {
  return <GuidePage content={guides["freelance-designer"]} />;
}
