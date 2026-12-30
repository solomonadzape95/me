import type { CSSProperties } from "react";

type Props = {
  slug: string;
  name?: string;
  logo?: string;
  wide?: boolean;
  tone?: "color" | "card";
  className?: string;
};

const POS_BY_SLUG: Record<string, string> = {
  pond: "15% 25%",
  workbench: "70% 20%",
  kai: "30% 75%",
  wwz: "85% 70%",
  "call-bs": "50% 45%",
  decode: "10% 80%",
  owambe: "60% 35%",
};

const hashSlug = (slug: string) =>
  [...slug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

/**
 * Renders the vectorized organic wave pattern (`/patterns/pattern.svg`)
 * via CSS `mask-image`.
 * - `tone="card"`: single layer that rests in B&W monochrome and morphs its
 *   own mat + wave colors and scale directly on `.project-card:hover`.
 * - `tone="color"`: coloured banner pattern.
 */
export const CardDoodlePattern = ({
  slug,
  wide = false,
  tone = "color",
  className = "",
}: Props) => {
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

  const toneClass = tone === "card" ? "card-doodle-card" : "card-doodle-mat";

  return (
    <div
      aria-hidden="true"
      className={
        "pointer-events-none absolute inset-0 select-none overflow-hidden " +
        toneClass +
        " " +
        className
      }
    >
      <div className="card-doodle-waves absolute inset-0" style={maskStyle} />
    </div>
  );
};
