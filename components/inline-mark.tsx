import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  src: string | StaticImageData;
  children: ReactNode;
  href?: string;
  alt?: string;
  darkBackdrop?: boolean;
  iconClassName?: string;
  className?: string;
};

export const INLINE_MARK_ICON_BASE =
  "inline-block h-[1.32em] w-[1.32em] align-[-0.24em] mr-[0.3em] rounded-[5px] object-contain";

export const INLINE_MARK_ICON_HOVER =
  "transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110 group-focus-visible:-rotate-6 group-focus-visible:scale-110";

export const INLINE_MARK_TEXT_BASE =
  "text-[1.12em] font-semibold text-(--color-ink)";

export const INLINE_MARK_TEXT_HOVER =
  "transition-colors duration-200 group-hover:text-(--color-accent) group-focus-visible:text-(--color-accent) group-hover:underline group-focus-visible:underline underline-offset-[3px]";

export const INLINE_MARK_LINK_CLASS =
  "group inline whitespace-nowrap rounded-[6px] px-1 -mx-1 py-[0.05em] transition-all duration-200 hover:bg-(--color-accent-soft) focus-visible:bg-(--color-accent-soft)";

/**
 * Inline project/company mark used inside prose. The outer wrapper is a
 * true inline element and the icon is inline-block with a negative
 * vertical-align, so the emphasized text sits on the exact paragraph
 * baseline. Hover styling only applies when the mark is a link.
 */
export const InlineMark = ({
  src,
  children,
  href,
  alt = "",
  darkBackdrop = false,
  iconClassName = "",
  className = "",
}: Props) => {
  const imageClass =
    INLINE_MARK_ICON_BASE +
    (darkBackdrop ? " bg-[#1e2a30] p-[2.5px]" : "") +
    (iconClassName ? " " + iconClassName : "") +
    (href ? " " + INLINE_MARK_ICON_HOVER : "");
  const textClass =
    INLINE_MARK_TEXT_BASE + (href ? " " + INLINE_MARK_TEXT_HOVER : "");

  const inner = (
    <>
      <Image
        src={src}
        alt={alt}
        width={24}
        height={24}
        unoptimized
        className={imageClass}
      />
      <span className={textClass}>{children}</span>
    </>
  );

  if (!href) {
    return (
      <span className={"inline whitespace-nowrap " + className}>{inner}</span>
    );
  }

  const classes = INLINE_MARK_LINK_CLASS + " " + className;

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
