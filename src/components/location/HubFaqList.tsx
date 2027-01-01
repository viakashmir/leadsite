import Link from "@/components/SiteLink";
import type { HubFaq } from "@/data/kashmir-faq";

// FAQ accordion for the Kashmir FAQ hub: like Faqs, plus a link under each
// answer to the guide with the detail. Schema is emitted once per page by the
// caller, so several groups can share one FAQPage.
export default function HubFaqList({ faqs }: { faqs: HubFaq[] }) {
  return (
    <div className="divide-y divide-zinc-200 overflow-hidden rounded-xl border border-zinc-200 bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-4 py-3 open:bg-[#fdf8f3]">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{f.q}</span>
            <span aria-hidden className="mt-0.5 shrink-0 text-lg leading-none text-brand transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.a}</p>
          {f.href && (
            <p className="mt-1.5 text-sm">
              <Link href={f.href} className="font-semibold text-brand hover:underline">
                {f.more ?? "Read the full guide"} →
              </Link>
            </p>
          )}
        </details>
      ))}
    </div>
  );
}
