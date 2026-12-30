import type { Author } from "@/lib/content";
import { textLink } from "@/lib/ui";

export default function ProfileLinks({ links }: { links: Author["links"] }) {
  return (
    <ul className="flex flex-wrap content-start gap-x-6 gap-y-2">
      {links.map((l) => {
        const external = l.type !== "email";
        return (
          <li key={l.type}>
            <a href={l.url} className={textLink} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>
              {l.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
