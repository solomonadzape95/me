import type { CSSProperties } from "react";

type Props = {
  slug: string;
  name?: string;
  logo?: string;
  wide?: boolean;
};

const PATTERN_BY_SLUG: Record<string, { file: string; pos: string }> = {
  pond: { file: "/patterns/pattern-1.png", pos: "20% 30%" },
  workbench: { file: "/patterns/pattern-2.png", pos: "50% 40%" },
  kai: { file: "/patterns/pattern-1.png", pos: "75% 65%" },
  wwz: { file: "/patterns/pattern-2.png", pos: "15% 75%" },
  "call-bs": { file: "/patterns/pattern-1.png", pos: "45% 15%" },
  decode: { file: "/patterns/pattern-2.png", pos: "80% 25%" },
};

const hashSlug = (slug: string) =>
  [...slug].reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

/**
 * Renders the organic wave pattern (`pattern-1.png` / `pattern-2.png` derived
 * from `pattern.jpg` and `pattern2.png`) tinted via CSS `mask-image` to lighter
 * versions of each project's `--project-color`.
 */
export const CardDoodlePattern = ({ slug, wide = false }: Props) => {
  const mapped = PATTERN_BY_SLUG[slug];
  const hash = hashSlug(slug);
  const file =
    mapped?.file ??
    (hash % 2 === 0 ? "/patterns/pattern-1.png" : "/patterns/pattern-2.png");
  const pos = mapped?.pos ?? `${(hash * 17) % 100}% ${(hash * 31) % 100}%`;

  const maskStyle: CSSProperties = {
    maskImage: `url("${file}")`,
    WebkitMaskImage: `url("${file}")`,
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
