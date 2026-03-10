import Link from "next/link";
import { LocalizedText } from "@/components/localized-text";

export default function HomePage() {
  const features = [
    {
      title: {
        en: "Math-aware content",
        zh: "数学公式友好"
      },
      copy: {
        en: "Inline and display equations render cleanly with KaTeX, so the algebra stays readable.",
        zh: "行内公式和块级公式都能通过 KaTeX 清晰渲染，推导过程更适合教学阅读。"
      }
    },
    {
      title: {
        en: "Copyable code blocks",
        zh: "可复制代码块"
      },
      copy: {
        en: "Examples are syntax highlighted and ship with a one-click copy action for notebooks and terminals.",
        zh: "示例代码自带语法高亮和一键复制，便于学生直接粘贴到 Notebook 或终端运行。"
      }
    },
    {
      title: {
        en: "Docs-grade navigation",
        zh: "文档级导航"
      },
      copy: {
        en: "Chapters live in a collapsible sidebar with a responsive mobile drawer.",
        zh: "章节结构放在可折叠侧边栏中，并提供适配移动端的抽屉式导航。"
      }
    }
  ];

  return (
    <div className="space-y-8">
      <section className="panel overflow-hidden p-8 sm:p-10">
        <LocalizedText
          as="p"
          className="text-sm font-semibold uppercase tracking-[0.22em] text-teal-700 dark:text-teal-300"
          en="Open Courseware"
          zh="开源课程平台"
        />
        <LocalizedText
          as="h1"
          className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 dark:text-slate-50 sm:text-5xl"
          en="Machine learning notes that keep the math and the code in the same place."
          zh="把数学推导和可运行代码放在同一页里的机器学习课程笔记。"
        />
        <LocalizedText
          as="p"
          className="mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300"
          en="This starter pairs readable chapter notes, rendered LaTeX, and executable code examples in a docs-first layout inspired by modern technical textbooks."
          zh="这个起步模板将清晰的章节讲义、LaTeX 公式渲染，以及可直接运行的代码示例组合在一起，整体体验参考现代技术文档与教材网站。"
        />
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/docs"
            className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
          >
            <LocalizedText en="Explore the docs" zh="查看文档" />
          </Link>
          <Link
            href="/docs/chapter-2/linear-regression"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-900 transition hover:border-slate-400 hover:bg-white/80 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-900/80"
          >
            <LocalizedText en="Jump to linear regression" zh="跳转到线性回归" />
          </Link>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-3">
        {features.map((feature) => (
          <article key={feature.title.en} className="panel p-6">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-slate-50">
              <LocalizedText en={feature.title.en} zh={feature.title.zh} />
            </h2>
            <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
              <LocalizedText en={feature.copy.en} zh={feature.copy.zh} />
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
