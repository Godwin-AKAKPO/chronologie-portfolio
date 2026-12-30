import ActivitiesPage from "@/page-content/ActivitiesPage";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata("en", "activities");

export default function Page() {
  return <ActivitiesPage locale="en" />;
}
