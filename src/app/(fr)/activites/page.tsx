import ActivitiesPage from "@/page-content/ActivitiesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("fr", "activities");

export default function Page() {
  return <ActivitiesPage locale="fr" />;
}
