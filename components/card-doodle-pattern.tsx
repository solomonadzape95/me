/* eslint-disable @next/next/no-img-element */

import type { CSSProperties } from "react";

type Props = {
  slug: string;
  name: string;
  logo?: string;
};

type Point = [number, number];

type PathShape = {
  key: string;
  d: string;
  width: number;
};

type DotShape = {
  key: string;
  cx: number;
  cy: number;
  r: number;
};

const DOODLE_KINDS = [
  "squiggle",
  "spiral",
  "starburst",
  "zigzag",
  "arrow",
  "loop",
  "dots",
  "coil",
] as const;

type DoodleKind = (typeof DOODLE_KINDS)[number];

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

const pointMapper = (
  cx: number,
  cy: number,
  rotationDeg: number,
  scale: number,
) => {
  const rad = (rotationDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);
  return (x: number, y: number): Point => {
    const sx = x * scale;
    const sy = y * scale;
    return [cx + sx * cos - sy * sin, cy + sx * sin + sy * cos];
  };
};

const pathFrom = (points: Point[]) =>
  points
    .map(
      ([x, y], index) =>
        `${index === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`,
    )
    .join(" ");

const shuffle = <T,>(items: T[], rng: () => number) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const buildDoodle = (
  kind: DoodleKind,
  cx: number,
  cy: number,
  rotation: number,
  scale: number,
  width: number,
  key: string,
  rng: () => number,
  paths: PathShape[],
  dots: DotShape[],
) => {
  const map = pointMapper(cx, cy, rotation, scale);

  if (kind === "dots") {
    const count = 4 + Math.floor(rng() * 3);
    for (let i = 0; i < count; i += 1) {
      const lx = (rng() - 0.5) * 4.6;
      const ly = (rng() - 0.5) * 1.5;
      const [gx, gy] = map(lx, ly);
      const localRadius = 0.3 + rng() * 0.2;
      dots.push({
        key: `${key}-${i}`,
        cx: Number(gx.toFixed(2)),
        cy: Number(gy.toFixed(2)),
        r: Number((localRadius * scale).toFixed(2)),
      });
    }
    return;
  }

  const points: Point[] = [];

  if (kind === "squiggle") {
    const length = 5.1 + rng() * 0.8;
    const amp = 0.7 + rng() * 0.35;
    const cycles = 1.55 + rng() * 0.9;
    const phase = rng() * Math.PI * 2;
    const steps = 14;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      points.push(
        map(
          -length / 2 + length * t,
          Math.sin(t * Math.PI * 2 * cycles + phase) * amp,
        ),
      );
    }
  } else if (kind === "spiral") {
    const turns = 1.3 + rng() * 0.6;
    const maxRadius = 1.05 + rng() * 0.25;
    const start = rng() * Math.PI * 2;
    const steps = 24;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const angle = start + t * Math.PI * 2 * turns;
      const radius = maxRadius * (0.14 + 0.86 * t);
      points.push(map(Math.cos(angle) * radius, Math.sin(angle) * radius));
    }
  } else if (kind === "starburst") {
    const rays = 6 + Math.floor(rng() * 3);
    const inner = 0.18 + rng() * 0.16;
    const outer = 1.15 + rng() * 0.4;
    const phase = rng() * Math.PI * 2;
    let d = "";
    for (let i = 0; i < rays; i += 1) {
      const angle = phase + (i / rays) * Math.PI * 2;
      const [x1, y1] = map(
        Math.cos(angle) * inner,
        Math.sin(angle) * inner,
      );
      const [x2, y2] = map(
        Math.cos(angle) * outer,
        Math.sin(angle) * outer,
      );
      d += `M${x1.toFixed(2)} ${y1.toFixed(2)} L${x2.toFixed(2)} ${y2.toFixed(2)} `;
    }
    paths.push({ key, d: d.trim(), width });
    return;
  } else if (kind === "zigzag") {
    const length = 3.8 + rng() * 0.9;
    const teeth = 3 + Math.floor(rng() * 2);
    const amp = 0.65 + rng() * 0.3;
    const steps = teeth * 2;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      points.push(
        map(
          -length / 2 + length * t,
          i === 0 || i === steps ? 0 : i % 2 === 0 ? amp : -amp,
        ),
      );
    }
  } else if (kind === "arrow") {
    const length = 3.8 + rng() * 0.8;
    const head = 1.05 + rng() * 0.3;
    const spread = (30 + rng() * 8) * (Math.PI / 180);
    const tipX = length / 2;
    const start = map(-length / 2, 0);
    const tip = map(tipX, 0);
    const upper = map(tipX - head * Math.cos(spread), -head * Math.sin(spread));
    const lower = map(tipX - head * Math.cos(spread), head * Math.sin(spread));
    const d =
      `M${start[0].toFixed(2)} ${start[1].toFixed(2)} ` +
      `L${tip[0].toFixed(2)} ${tip[1].toFixed(2)} ` +
      `M${upper[0].toFixed(2)} ${upper[1].toFixed(2)} ` +
      `L${tip[0].toFixed(2)} ${tip[1].toFixed(2)} ` +
      `L${lower[0].toFixed(2)} ${lower[1].toFixed(2)}`;
    paths.push({ key, d, width });
    return;
  } else if (kind === "loop") {
    const radius = 0.85 + rng() * 0.22;
    const centerX = 0.45;
    const start = -Math.PI * 0.78;
    const turns = 1.12 + rng() * 0.12;
    const tailStart = map(-2.5, 0.9);
    const tailMid = map(-1.35, 0.35);
    const steps = 24;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const angle = start + t * Math.PI * 2 * turns;
      const drift = 1 - t * 0.06;
      points.push(
        map(
          centerX + Math.cos(angle) * radius * drift,
          Math.sin(angle) * radius * drift,
        ),
      );
    }
    points.unshift(tailStart, tailMid);
  } else {
    const length = 4.4 + rng() * 0.8;
    const loops = 2.4 + rng() * 0.9;
    const amp = 0.75 + rng() * 0.25;
    const steps = 30;
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const angle = t * Math.PI * 2 * loops;
      points.push(
        map(
          -length / 2 + length * t + Math.cos(angle) * 0.5,
          Math.sin(angle) * amp,
        ),
      );
    }
  }

  paths.push({ key, d: pathFrom(points), width });
};

export const CardDoodlePattern = ({ slug, name, logo }: Props) => {
  const rng = mulberry32(hashSeed(slug));

  // Four slots of every doodle kind, shuffled deterministically per project.
  const pool = shuffle(
    DOODLE_KINDS.flatMap((kind) => [kind, kind, kind, kind]),
    rng,
  );

  const paths: PathShape[] = [];
  const dots: DotShape[] = [];

  let poolIndex = 0;
  for (let edge = 0; edge < 4; edge += 1) {
    for (let slot = 0; slot < 8; slot += 1) {
      const kind = pool[poolIndex];
      poolIndex += 1;
      const frac = Math.min(
        0.94,
        Math.max(0.06, 0.09 + (slot / 7) * 0.82 + (rng() - 0.5) * 0.035),
      );
      const depth = 3.35 + (rng() - 0.5) * 0.8;
      let cx = 0;
      let cy = 0;
      let baseAngle = 0;
      if (edge === 0) {
        cx = frac * 100;
        cy = depth;
        baseAngle = 0;
      } else if (edge === 1) {
        cx = 100 - depth;
        cy = frac * 100;
        baseAngle = 90;
      } else if (edge === 2) {
        cx = frac * 100;
        cy = 100 - depth;
        baseAngle = 180;
      } else {
        cx = depth;
        cy = frac * 100;
        baseAngle = 270;
      }
      const rotation = baseAngle + (rng() - 0.5) * 30;
      const scale = 0.82 + rng() * 0.34;
      const width = Number((1.75 + rng() * 0.75).toFixed(2));
      buildDoodle(
        kind,
        cx,
        cy,
        rotation,
        scale,
        width,
        `d-${edge}-${slot}`,
        rng,
        paths,
        dots,
      );
    }
  }

  const topNameOffset = 16 + rng() * 20;
  const bottomNameOffset = 54 + rng() * 20;
  const leftNameOffset = 17 + rng() * 21;
  const rightNameOffset = 57 + rng() * 21;
  const topRot = (rng() - 0.5) * 8;
  const bottomRot = (rng() - 0.5) * 8;

  const logoStamps = logo
    ? [
        {
          key: "top",
          style: {
            top: "2px",
            left: `${64 + rng() * 16}%`,
            width: 22 + rng() * 4,
            height: 22 + rng() * 4,
            transform: `rotate(${(rng() - 0.5) * 16}deg)`,
          } as CSSProperties,
        },
        {
          key: "bottom",
          style: {
            bottom: "2px",
            left: `${11 + rng() * 16}%`,
            width: 22 + rng() * 4,
            height: 22 + rng() * 4,
            transform: `rotate(${(rng() - 0.5) * 16}deg)`,
          } as CSSProperties,
        },
        {
          key: "left",
          style: {
            left: "2px",
            top: `${54 + rng() * 16}%`,
            width: 22 + rng() * 4,
            height: 22 + rng() * 4,
            transform: `rotate(${(rng() - 0.5) * 16}deg)`,
          } as CSSProperties,
        },
        {
          key: "right",
          style: {
            right: "2px",
            top: `${21 + rng() * 16}%`,
            width: 22 + rng() * 4,
            height: 22 + rng() * 4,
            transform: `rotate(${(rng() - 0.5) * 16}deg)`,
          } as CSSProperties,
        },
      ]
    : [];

  const logoClassName =
    "card-doodle-logo pointer-events-none absolute block object-contain" +
    (slug === "pond" ? " pond-card-logo" : "");

  return (
    <div
      aria-hidden="true"
      className="card-doodle-mat pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="card-doodle-svg absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        <g
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {paths.map((shape) => (
            <path
              key={shape.key}
              d={shape.d}
              strokeWidth={shape.width}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
        <g fill="currentColor" stroke="none">
          {dots.map((dot) => (
            <circle key={dot.key} cx={dot.cx} cy={dot.cy} r={dot.r} />
          ))}
        </g>
      </svg>

      <span
        className="card-doodle-name absolute whitespace-nowrap font-display text-[0.56rem] font-bold leading-none tracking-[0.16em]"
        style={{
          top: "5px",
          left: `${topNameOffset}%`,
          transform: `translateX(-50%) rotate(${topRot}deg)`,
        }}
      >
        {name}
      </span>
      <span
        className="card-doodle-name absolute whitespace-nowrap font-display text-[0.56rem] font-bold leading-none tracking-[0.16em]"
        style={{
          bottom: "5px",
          left: `${bottomNameOffset}%`,
          transform: `translateX(-50%) rotate(${bottomRot}deg)`,
        }}
      >
        {name}
      </span>
      <span
        className="card-doodle-name absolute whitespace-nowrap font-display text-[0.56rem] font-bold leading-none tracking-[0.16em]"
        style={{
          top: `${leftNameOffset}%`,
          left: "5px",
          writingMode: "vertical-rl",
          transform: "translateY(-50%) rotate(180deg)",
        }}
      >
        {name}
      </span>
      <span
        className="card-doodle-name absolute whitespace-nowrap font-display text-[0.56rem] font-bold leading-none tracking-[0.16em]"
        style={{
          top: `${rightNameOffset}%`,
          right: "5px",
          writingMode: "vertical-rl",
          transform: "translateY(-50%)",
        }}
      >
        {name}
      </span>

      {logoStamps.map((stamp) => (
        <img
          key={stamp.key}
          src={logo}
          alt=""
          draggable={false}
          className={logoClassName}
          style={stamp.style}
        />
      ))}
    </div>
  );
};
