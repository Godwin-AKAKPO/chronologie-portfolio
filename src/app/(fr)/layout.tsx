import "../globals.css";
import RootHtml from "@/components/RootHtml";
import { baseMetadata } from "@/lib/metadata";

export const metadata = baseMetadata;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootHtml locale="fr">{children}</RootHtml>;
}
