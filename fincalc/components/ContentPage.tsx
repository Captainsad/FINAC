export default function ContentPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="py-10">
      <h1 className="text-3xl font-bold text-ink">{title}</h1>
      {updated && (
        <p className="mt-1 text-sm text-slate-500">Last updated: {updated}</p>
      )}
      <div className="mt-6 max-w-none space-y-4 leading-relaxed text-slate-700 [&_a]:text-brand [&_a]:underline [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc">
        {children}
      </div>
    </article>
  );
}
