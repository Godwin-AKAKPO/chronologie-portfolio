import MarkdownPage from "@/page-content/MarkdownPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "supervision");

export default function Page() {
  return <MarkdownPage locale="en" pageKey="supervision" file="supervision" />;
}
