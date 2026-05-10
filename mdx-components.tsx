import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  pre: ({ children }) => <pre className="my-4 rounded-lg border border-border overflow-x-auto">{children}</pre>,
  code: ({ children }) => (
    <code className="rounded bg-code-bg px-1.5 py-0.5 text-sm font-mono">{children}</code>
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
