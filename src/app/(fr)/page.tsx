import HomePage from "@/page-content/HomePage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "home");

export default function Page() {
  return <HomePage locale="fr" />;
}
