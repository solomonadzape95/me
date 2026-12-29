import type { ReactNode } from "react";

/**
 * Pages wrap themselves in `<SiteShell>` as a pass-through. The header,
 * footer and route-animator live in `app/layout.tsx` so they persist across
 * navigations. Kept so pages don't need to change their outer wrapper.
 */
export const SiteShell = ({ children }: { children: ReactNode }) => (
  <>{children}</>
);

type SectionProps = {
  label: string;
  count?: number;
  action?: ReactNode;
  children: ReactNode;
  id?: string;
};

export const Section = ({ label, count, action, children, id }: SectionProps) => (
  <section id={id} className="space-y-8">
    <header className="flex items-baseline justify-between border-b border-dotted border-(--color-rule) pb-3">
      <h2 className="text-sm font-semibold lowercase text-(--color-ink)">
        {label}
      </h2>
      {action ??
        (count != null && (
          <span className="label-mono text-(--color-ink-soft) tabular-nums">
            [{count}]
          </span>
        ))}
    </header>
    <div className="space-y-6 pb-6 pt-1">{children}</div>
  </section>
);
