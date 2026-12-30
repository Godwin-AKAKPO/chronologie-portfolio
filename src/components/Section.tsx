// Titre dans la marge gauche, contenu à droite.
export default function Section({
  title,
  intro,
  id,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="grid scroll-mt-20 gap-x-12 gap-y-6 border-t border-line py-12 first:border-t-0 lg:grid-cols-[17rem_minmax(0,1fr)] lg:py-16">
      <div>
        <h2 className="text-2xl leading-tight font-bold tracking-tight">{title}</h2>
        {intro && <div className="mt-3 text-soft">{intro}</div>}
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
