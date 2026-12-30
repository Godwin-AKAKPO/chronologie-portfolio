import MarkdownPage from "@/page-content/MarkdownPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "teaching");

export default function Page() {
  return <MarkdownPage locale="fr" pageKey="teaching" file="teaching" />;
}
