import ResearchPage from "@/page-content/ResearchPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "research");

export default function Page() {
  return <ResearchPage locale="fr" />;
}
