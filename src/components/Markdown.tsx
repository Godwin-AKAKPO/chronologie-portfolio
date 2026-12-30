import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function cellBody(cell: ReactNode): ReactNode {
  if (isValidElement<{ children?: ReactNode }>(cell)) return cell.props.children;
  return cell;
}

// Sur petit écran, chaque ligne du tableau devient une carte avec le nom de la colonne.
function ResponsiveTable({ children }: { children?: ReactNode }) {
  let headers: string[] = [];
  const rows: ReactNode[][] = [];
  for (const part of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode }>(part)) continue;
    if (part.type === "thead") {
      const tr = Children.toArray(part.props.children).find((n) => isValidElement(n));
      if (isValidElement<{ children?: ReactNode }>(tr)) headers = Children.toArray(tr.props.children).map(textOf);
    }
    if (part.type === "tbody") {
      for (const tr of Children.toArray(part.props.children)) {
        if (isValidElement<{ children?: ReactNode }>(tr)) rows.push(Children.toArray(tr.props.children));
      }
    }
  }
  if (rows.length === 0) return <table>{children}</table>;
  return (
    <>
      <div className="hidden overflow-x-auto sm:block">
        <table>{children}</table>
      </div>
      <ul className="not-prose space-y-3 sm:hidden">
        {rows.map((cells, i) => (
          <li key={i} className="border border-line p-4">
            {cells.map((cell, j) => (
              <p key={j} className="mt-2 first:mt-0">
                {headers[j] && <span className="block text-xs text-soft">{headers[j]}</span>}
                {cellBody(cell)}
              </p>
            ))}
          </li>
        ))}
      </ul>
    </>
  );
}

// Rendu Markdown (tableaux, listes…) avec la typographie Tailwind.
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="prose max-w-none prose-table:text-sm">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: ResponsiveTable }}>
        {children}
      </ReactMarkdown>
    </div>
  );
}
