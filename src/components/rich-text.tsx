import Link from "next/link";
import { Fragment, type ReactNode } from "react";

// Blog paragraphs may contain Markdown-style links: [anchor text](/path or https://...).
// Text without that pattern renders unchanged.
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    const [whole, label, href] = match;
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      href.startsWith("/") ? (
        <Link href={href} className="inline-link">{label}</Link>
      ) : (
        <a href={href} className="inline-link">{label}</a>
      ),
    );
    last = match.index + whole.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts.map((part, index) => <Fragment key={index}>{part}</Fragment>)}</>;
}
