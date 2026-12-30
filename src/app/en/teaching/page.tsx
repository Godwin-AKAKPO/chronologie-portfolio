import MarkdownPage from "@/page-content/MarkdownPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "teaching");

export default function Page() {
  return <MarkdownPage locale="en" pageKey="teaching" file="teaching" />;
}
