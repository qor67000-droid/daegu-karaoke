import { buildMetadata } from "@/lib/seo";
import { VenuePage } from "@/components/venue-page";

export const metadata = buildMetadata("/the-crown/");

export default function TheCrownPage() {
  return <VenuePage locale="ko" />;
}
