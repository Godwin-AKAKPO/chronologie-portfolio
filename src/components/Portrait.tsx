import Image from "next/image";
import type { Author } from "@/lib/content";

// Photo de profil, ou initiales tant qu'aucune photo n'est renseignée dans author/*.yaml.
export default function Portrait({ author, className = "" }: { author: Author; className?: string }) {
  if (author.photo) {
    return <Image src={author.photo} alt={author.name} width={800} height={800} priority className={`object-cover ${className}`} />;
  }
  const initials = author.name
    .split(/\s+/)
    .map((part) => part[0])
    .join("");
  return (
    <div aria-hidden className={`grid place-items-center bg-accent font-serif text-on-accent ${className}`}>
      <span className="text-[length:inherit] leading-none tracking-tight">{initials}</span>
    </div>
  );
}
