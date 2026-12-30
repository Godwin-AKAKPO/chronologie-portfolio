import PublicationsPage from "@/page-content/PublicationsPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "publications");

export default function Page() {
  return <PublicationsPage locale="en" />;
}
