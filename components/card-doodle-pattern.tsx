import type { CSSProperties } from "react";

type Props = {
  slug: string;
  name?: string;
  logo?: string;
  wide?: boolean;
};

const POS_BY_SLUG: Record<string, string> = {
  pond: "15% 25%",
  workbench: "70% 20%",
  kai: "30% 75%",
  wwz: "85% 70%",
  "call-bs": "50% 45%",
  decode: "10% 80%",
};

const hashSlug = (slug: string) =>
  [...slug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

/**
 * Renders the vectorized organic wave pattern (`/patterns/pattern.svg`)
 * tinted via CSS `mask-image` to lighter versions of each project's
 * `--project-color`.
 */
export const CardDoodlePattern = ({ slug, wide = false }: Props) => {
  const hash = hashSlug(slug);
  const pos = POS_BY_SLUG[slug] ?? `${(hash * 17) % 100}% ${(hash * 31) % 100}%`;

  const maskStyle: CSSProperties = {
    maskImage: 'url("/patterns/pattern.svg")',
    WebkitMaskImage: 'url("/patterns/pattern.svg")',
    maskRepeat: "no-repeat",
    WebkitMaskRepeat: "no-repeat",
    maskPosition: wide ? "top center" : pos,
    WebkitMaskPosition: wide ? "top center" : pos,
    maskSize: wide ? "100% auto" : "cover",
    WebkitMaskSize: wide ? "100% auto" : "cover",
  };

  return (
    <div
      aria-hidden="true"
      className="card-doodle-mat pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      <div
        className="card-doodle-waves absolute inset-0"
        style={maskStyle}
      />
    </div>
  );
};
