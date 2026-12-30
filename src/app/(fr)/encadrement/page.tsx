import MarkdownPage from "@/page-content/MarkdownPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "supervision");

export default function Page() {
  return <MarkdownPage locale="fr" pageKey="supervision" file="supervision" />;
}
