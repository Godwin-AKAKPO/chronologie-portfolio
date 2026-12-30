// Élément de liste : intitulé, précisions, texte ; date alignée à droite sur grand écran.
export default function Entry({
  title,
  mark,
  meta,
  id,
  children,
}: {
  title: React.ReactNode;
  mark?: React.ReactNode;
  meta?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <li id={id} className="scroll-mt-24 border-t border-line py-6 first:border-t-0 first:pt-0">
      <div className="flex flex-col-reverse justify-between gap-x-8 gap-y-1 sm:flex-row sm:items-baseline">
        <h3 className="max-w-[46ch] text-xl leading-snug font-semibold">{title}</h3>
        {mark && <p className="shrink-0 text-soft tabular-nums">{mark}</p>}
      </div>
      {meta && <p className="mt-1 text-soft">{meta}</p>}
      {children && <div className="mt-2 max-w-[68ch]">{children}</div>}
    </li>
  );
}
