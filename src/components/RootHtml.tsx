import ThemeScript from "./ThemeScript";
import type { Locale } from "@/lib/site";

// Balise <html> propre à chaque langue (un layout racine par langue : (fr) et en).
export default function RootHtml({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      {/* eslint-disable-next-line @next/next/no-head-element -- layout racine (App Router) */}
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">{children}</body>
    </html>
  );
}
