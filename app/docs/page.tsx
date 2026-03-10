import Link from "next/link";
import { LocalizedText } from "@/components/localized-text";
import { chapters } from "@/lib/navigation";

export const metadata = {
  title: "Documentation | ML Theory & Practice"
};

export default function DocsIndexPage() {
  return (
    <section className="space-y-6">
      <div className="panel p-8">
        <LocalizedText
          as="p"
          className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300"
          en="Documentation"
          zh="文档"
        />
        <LocalizedText
          as="h1"
          className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50"
          en="Course chapters"
          zh="课程章节"
        />
        <LocalizedText
          as="p"
          className="mt-4 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300"
          en="Start from the conceptual overview or jump straight into a chapter. Each page is MDX-backed, so text, equations, and React components can live together."
          zh="你可以从课程总览开始，也可以直接进入具体章节。每个页面都由 MDX 驱动，因此正文、公式和 React 组件可以自然地写在一起。"
        />
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {chapters.map((chapter) => (
          <article key={chapter.id} className="panel p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              <LocalizedText en={chapter.label.en} zh={chapter.label.zh} />
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950 dark:text-slate-50">
              <LocalizedText en={chapter.title.en} zh={chapter.title.zh} />
            </h2>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
              <LocalizedText en={chapter.description.en} zh={chapter.description.zh} />
            </p>
            <Link
              href={chapter.items[0]?.href ?? "/docs"}
              className="mt-5 inline-flex rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-white/80 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900/80"
            >
              <LocalizedText en="Open chapter" zh="打开章节" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
