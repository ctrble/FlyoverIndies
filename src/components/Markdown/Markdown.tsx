import { Markdown as ReactMarkdown } from "@tanstack/markdown/react";
import type { MarkdownDocument } from "@tanstack/markdown";

type MarkdownProps = {
  content: string | MarkdownDocument;
  className?: string;
  headingAnchors?: boolean;
};

export default function Markdown({
  content,
  className,
  headingAnchors = false,
}: MarkdownProps) {
  return (
    <div className={className}>
      <ReactMarkdown headingAnchors={headingAnchors}>{content}</ReactMarkdown>
    </div>
  );
}
