import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";

/**
 * Tiny, safe renderer for the assistant's replies: **bold**, [links](…), "- " bullet lists, paragraphs.
 * It builds React elements (never innerHTML) and only accepts site-relative, https://, mailto: and tel: links.
 */
const INLINE = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

function safeHref(h: string): "internal" | "external" | "mail" | null {
  if (/^\/(?!\/)/.test(h)) return "internal";
  if (/^https:\/\//i.test(h)) return "external";
  if (/^(mailto:[^\s]+|tel:\+?\d+)$/i.test(h)) return "mail";
  return null;
}

const linkCls = "font-semibold text-brand-red underline underline-offset-2 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2";

/** Phone numbers keep their left-to-right order inside Arabic text. */
function bidiSafe(text: string): ReactNode[] {
  return text.split(/(\+?\d[\d\s().-]{6,}\d)/g).map((p, i) => (i % 2 ? <bdi key={i} dir="ltr" className="whitespace-nowrap">{p}</bdi> : p));
}

function inline(text: string, onNavigate?: () => void): ReactNode[] {
  return text.split(INLINE).map((part, i) => {
    const b = part.match(/^\*\*([^*]+)\*\*$/);
    if (b) return <strong key={i}>{b[1]}</strong>;
    const l = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (l) {
      const kind = safeHref(l[2]);
      if (kind === "internal") return <Link key={i} to={l[2]} className={linkCls} onClick={onNavigate}>{l[1]}</Link>;
      if (kind === "external") return <a key={i} href={l[2]} target="_blank" rel="noopener noreferrer" className={linkCls}>{bidiSafe(l[1])}</a>;
      if (kind === "mail") return <a key={i} href={l[2]} className={linkCls}>{bidiSafe(l[1])}</a>;
      return <Fragment key={i}>{l[1]}</Fragment>;
    }
    return <Fragment key={i}>{bidiSafe(part)}</Fragment>;
  });
}

export function Markdown({ text, onNavigate }: { text: string; onNavigate?: () => void }) {
  const blocks = text.split(/\n{2,}/);
  return (
    <>
      {blocks.map((block, bi) => {
        // group consecutive lines into bullet lists and text paragraphs
        const groups: { bullet: boolean; lines: string[] }[] = [];
        for (const l of block.split("\n")) {
          const bullet = /^\s*[-•]\s+/.test(l);
          const g = groups[groups.length - 1];
          if (g && g.bullet === bullet) g.lines.push(l);
          else groups.push({ bullet, lines: [l] });
        }
        return (
          <div key={bi} className={bi ? "mt-2" : ""}>
            {groups.map((g, gi) =>
              g.bullet ? (
                <ul key={gi} className="my-1 list-disc space-y-1 ps-5">
                  {g.lines.map((l, li) => <li key={li}>{inline(l.replace(/^\s*[-•]\s+/, ""), onNavigate)}</li>)}
                </ul>
              ) : (
                <p key={gi}>
                  {g.lines.map((l, li) => <Fragment key={li}>{li > 0 && <br />}{inline(l, onNavigate)}</Fragment>)}
                </p>
              ),
            )}
          </div>
        );
      })}
    </>
  );
}
