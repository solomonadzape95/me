import type { ReactNode } from "react";

/**
 * Page container. The header, footer and route-animator live in
 * `app/layout.tsx` so they persist across navigations. Regular pages keep the
 * 68rem reading measure; showcase pages opt into `fullWidth`.
 */
export const SiteShell = ({
  children,
  fullWidth = false,
}: {
  children: ReactNode;
  fullWidth?: boolean;
}) => (
  <div
    className={
      fullWidth
        ? "w-full px-4 pt-2 sm:px-6 md:pt-4 lg:px-8"
        : "mx-auto w-full max-w-[68rem] px-6 pt-8 md:px-10 md:pt-14"
    }
  >
    {children}
  </div>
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
