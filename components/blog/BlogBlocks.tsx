import { GlossaryBlocks } from "@/components/glossary/GlossaryBlocks";
import { RichText } from "@/components/glossary/RichText";
import type { GlossaryBlock } from "@/lib/content/glossary";
import type { BlogBlock } from "@/lib/content/blog";

/**
 * Блоки статьи блога. Общие с словарём блоки (абзацы, списки, врезки, сравнения, шаги, таблицы)
 * рендерит GlossaryBlocks — так оформление совпадает со /slovar/. Здесь добавлены
 * нумерованный список (ol) и практический пример (example).
 */
export function BlogBlocks({ blocks }: { blocks: readonly BlogBlock[] }) {
  const groups: (GlossaryBlock[] | BlogBlock)[] = [];
  for (const b of blocks) {
    if (b.type === "ol" || b.type === "example" || b.type === "code") {
      groups.push(b);
      continue;
    }
    const last = groups[groups.length - 1];
    if (Array.isArray(last)) last.push(b);
    else groups.push([b]);
  }

  return (
    <div className="space-y-5">
      {groups.map((g, i) => {
        if (Array.isArray(g)) return <GlossaryBlocks key={i} blocks={g} />;
        if (g.type === "ol") {
          return (
            <ol key={i} className="max-w-[70ch] space-y-3 pt-1">
              {g.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-slate-700">
                  <span
                    aria-hidden
                    data-num={j + 1}
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold tabular-nums text-brand-700 before:content-[attr(data-num)]"
                  />
                  <span className="leading-relaxed">
                    <RichText text={item} />
                  </span>
                </li>
              ))}
            </ol>
          );
        }
        if (g.type === "example") {
          return (
            <div key={i} role="note" className="max-w-[70ch] rounded-xl border border-amber-200 bg-amber-50/60 p-4 md:p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-white" aria-hidden>
                  <svg focusable="false" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
                    <path d="M10 2.5 12.2 7l5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5L2.8 7.7l5-.7L10 2.5Z" />
                  </svg>
                </span>
                {g.title ?? "Пример"}
              </p>{" "}
              <p className="mt-2 leading-relaxed text-slate-700">
                <RichText text={g.text} />
              </p>
              {g.items?.length ? (
                <ul className="mt-3 space-y-2">
                  {g.items.map((item, j) => (
                    <li key={j} className="flex gap-2.5 leading-relaxed text-slate-700">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden />
                      <span>
                        <RichText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        }
        if (g.type === "code") {
          return (
            <figure key={i} className="max-w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
              {g.caption ? (
                <figcaption className="border-b border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300">
                  {g.caption}
                </figcaption>
              ) : null}
              <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed text-slate-100 md:text-sm" tabIndex={0}>
                <code className="font-mono">{g.code}</code>
              </pre>
            </figure>
          );
        }
        return null;
      })}
    </div>
  );
}
