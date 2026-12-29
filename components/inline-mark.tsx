import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  src: string | StaticImageData;
  children: ReactNode;
  href?: string;
  alt?: string;
  darkBackdrop?: boolean;
  className?: string;
};

/**
 * Inline project/company mark used inside prose. Renders a small crisp icon
 * next to deeper-ink emphasized text, optionally wrapped in a link.
 */
export const InlineMark = ({
  src,
  children,
  href,
  alt = "",
  darkBackdrop = false,
  className = "",
}: Props) => {
  const inner = (
    <>
      <Image
        src={src}
        alt={alt}
        width={24}
        height={24}
        unoptimized
        className={
          "inline-block h-[1.15em] w-[1.15em] shrink-0 -translate-y-[0.04em] rounded-[4px] object-contain " +
          (darkBackdrop ? "bg-[#1e2a30] p-[2px]" : "")
        }
      />
      <span>{children}</span>
    </>
  );

  const classes =
    "inline-flex items-center gap-1.5 align-baseline font-medium text-(--color-ink) " +
    (href
      ? "underline-offset-4 transition-colors hover:text-(--color-accent) hover:underline "
      : "") +
    className;

  if (!href) {
    return <span className={classes}>{inner}</span>;
  }

  if (/^(https?:|mailto:)/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
};
