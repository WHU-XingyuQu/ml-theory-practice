import type { MDXComponents } from "mdx/types";
import { isValidElement } from "react";
import { CodeBlock } from "@/components/code-block";

type CodeElementProps = {
  className?: string;
  children?: string | string[];
};

const defaults: MDXComponents = {
  a: ({ className, ...props }) => (
    <a
      className={["font-medium text-teal-700 underline decoration-teal-500 underline-offset-4 dark:text-teal-300", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    />
  ),
  code: ({ className, children, ...props }) => {
    if (className?.startsWith("language-")) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        className="rounded-md bg-slate-200/70 px-1.5 py-1 text-[0.9em] text-slate-900 dark:bg-slate-800/80 dark:text-slate-100"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }) => {
    if (isValidElement<CodeElementProps>(children)) {
      const className = children.props.className ?? "";
      const languageMatch = /language-([\w-]+)/.exec(className);
      const content = children.props.children;
      const code = Array.isArray(content) ? content.join("") : content ?? "";

      return <CodeBlock code={String(code).replace(/\n$/, "")} language={languageMatch?.[1] ?? "text"} />;
    }

    return <pre>{children}</pre>;
  }
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...defaults,
    ...components
  };
}
