import PublicationsPage from "@/page-content/PublicationsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "publications");

export default function Page() {
  return <PublicationsPage locale="fr" />;
}
