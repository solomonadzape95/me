/* eslint-disable @next/next/no-img-element */

type Props = {
  slug: string;
  name: string;
  logo?: string;
  wide?: boolean;
};

const DOODLE_KINDS = [
  "spiral",
  "starburst",
  "squiggle",
  "zigzag",
  "coil",
  "arrow",
  "loop",
] as const;

type DoodleKind = (typeof DOODLE_KINDS)[number];

const ROW_COUNT = 6;
const PAIRS_PER_ROW = 5;

const hashSeed = (value: string) => {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const mulberry32 = (seed: number) => {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const shuffle = <T,>(items: T[], rng: () => number) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const pathFrom = (points: Array<[number, number]>) =>
  points
    .map(
      ([x, y], index) =>
        `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`,
    )
    .join(" ");

const spiralPath = (() => {
  const points: Array<[number, number]> = [];
  const steps = 48;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = -Math.PI / 2 + t * Math.PI * 2 * 2.4;
    const radius = 2 + t * 11;
    points.push([
      16 + Math.cos(angle) * radius,
      16 + Math.sin(angle) * radius,
    ]);
  }
  return pathFrom(points);
})();

const coilPath = (() => {
  const points: Array<[number, number]> = [];
  const steps = 56;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const angle = -Math.PI / 2 + t * Math.PI * 2 * 2.6;
    points.push([
      4 + t * 24 + Math.cos(angle) * 4.2,
      16 + Math.sin(angle) * 7,
    ]);
  }
  return pathFrom(points);
})();

const squigglePath = (() => {
  const points: Array<[number, number]> = [];
  const steps = 24;
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    points.push([3 + t * 26, 16 + Math.sin(t * Math.PI * 2 * 2) * 6]);
  }
  return pathFrom(points);
})();

const starburstPath = (() => {
  const rays = 8;
  const segments: string[] = [];
  for (let i = 0; i < rays; i += 1) {
    const angle = -Math.PI / 2 + (i / rays) * Math.PI * 2;
    const inner = i % 2 === 0 ? 4.5 : 6;
    const outer = i % 2 === 0 ? 13 : 11;
    const x1 = 16 + Math.cos(angle) * inner;
    const y1 = 16 + Math.sin(angle) * inner;
    const x2 = 16 + Math.cos(angle) * outer;
    const y2 = 16 + Math.sin(angle) * outer;
    segments.push(
      `M${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)}`,
    );
  }
  return segments.join(" ");
})();

const DOODLE_PATHS: Record<DoodleKind, string> = {
  spiral: spiralPath,
  starburst: starburstPath,
  squiggle: squigglePath,
  zigzag: "M3 22 L9 10 L15 22 L21 10 L27 22",
  coil: coilPath,
  arrow: "M4 25 L26 7 M15 7 L26 7 L26 18",
  loop:
    "M4 25 C10 25 9 8 16 8 C23 8 23 22 17 22 C12 22 12 15 17 15 C21 15 23 19 28 19",
};

const DoodleIcon = ({ kind, size }: { kind: DoodleKind; size: number }) => (
  <svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 32 32"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth={2.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="card-doodle-icon shrink-0"
  >
    <path d={DOODLE_PATHS[kind]} />
  </svg>
);

type RowItem =
  | { kind: "doodle"; key: string; doodle: DoodleKind; size: number }
  | { kind: "lockup"; key: string };

export const CardDoodlePattern = ({ slug, name, logo, wide = false }: Props) => {
  const rng = mulberry32(hashSeed(slug));
  const rowCount = wide ? 7 : ROW_COUNT;
  const pairsPerRow = wide ? 12 : PAIRS_PER_ROW;

  // Strictly inside -14deg..-22deg, or +14deg..+18deg for variety.
  const tiltSign = rng() < 0.35 ? 1 : -1;
  const tiltMagnitude = tiltSign > 0 ? 14.2 + rng() * 3.6 : 14.2 + rng() * 7.4;
  const tilt = Number((tiltSign * tiltMagnitude).toFixed(2));

  const stagger = Number((28 + rng() * 14).toFixed(1));

  // Enough doodles for every row (both card and widescreen banner widths).
  const doodlePool = shuffle(
    DOODLE_KINDS.flatMap((kind) => Array<DoodleKind>(wide ? 28 : 12).fill(kind)),
    rng,
  );
  let doodleIndex = 0;
  const nextDoodle = (): DoodleKind => {
    const kind = doodlePool[doodleIndex % doodlePool.length];
    doodleIndex += 1;
    return kind;
  };
  const nextIconSize = () => 28 + Math.floor(rng() * 4) * 2;

  const rows: Array<{ key: string; items: RowItem[]; offset: number }> = [];
  for (let row = 0; row < rowCount; row += 1) {
    const items: RowItem[] = [];
    if (logo) {
      for (let pair = 0; pair < pairsPerRow; pair += 1) {
        const doodleItem: RowItem = {
          kind: "doodle",
          key: `d-${row}-${pair}`,
          doodle: nextDoodle(),
          size: nextIconSize(),
        };
        const lockupItem: RowItem = {
          kind: "lockup",
          key: `l-${row}-${pair}`,
        };
        if (row % 2 === 0) {
          items.push(doodleItem, lockupItem);
        } else {
          items.push(lockupItem, doodleItem);
        }
      }
    } else {
      // Never orphan the project name: without a logo the rows stay icon-only.
      const iconCount = wide ? 24 : 12;
      for (let slot = 0; slot < iconCount; slot += 1) {
        items.push({
          kind: "doodle",
          key: `d-${row}-${slot}`,
          doodle: nextDoodle(),
          size: nextIconSize(),
        });
      }
    }
    rows.push({
      key: `row-${row}`,
      items,
      offset: row % 2 === 0 ? -stagger : stagger,
    });
  }

  const lockupClassName =
    "inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-[1.15rem] font-bold lowercase leading-none tracking-[-0.02em]";
  const logoClassName =
    "h-6 w-6 shrink-0 rounded-[5px] object-contain opacity-45 grayscale" +
    (slug === "pond" ? " pond-card-logo" : "");

  return (
    <div
      aria-hidden="true"
      className="card-doodle-mat pointer-events-none absolute inset-0 select-none overflow-hidden"
    >
      <div
        className={
          "absolute flex flex-col justify-between gap-4 " +
          (wide ? "inset-[-42%]" : "inset-[-32%]")
        }
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        {rows.map((row) => (
          <div
            key={row.key}
            className="flex shrink-0 flex-nowrap items-center justify-center gap-5"
            style={{ transform: `translateX(${row.offset}px)` }}
          >
            {row.items.map((item) =>
              item.kind === "doodle" ? (
                <DoodleIcon
                  key={item.key}
                  kind={item.doodle}
                  size={item.size}
                />
              ) : (
                <span key={item.key} className={lockupClassName}>
                  <img
                    src={logo}
                    alt=""
                    draggable={false}
                    width={24}
                    height={24}
                    className={logoClassName}
                  />
                  <span>{name.toLowerCase()}</span>
                </span>
              ),
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
