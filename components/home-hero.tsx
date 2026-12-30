import Image from "next/image";

import { IntroCopy } from "./intro-copy";

export const HomeHero = () => {
  return (
    <header className="grid grid-cols-1 gap-y-8 md:grid-cols-12">
      <h1 className="page-title md:col-span-11">
        <span className="block text-(--color-ink-soft)">
          hey, i&apos;m{" "}
          <span className="whitespace-nowrap text-(--color-ink)">
            <Image
              src="/avatar.jpeg"
              alt="Solomon Adzape"
              width={88}
              height={88}
              priority
              className="mr-[0.2em] inline-block h-[1.08em] w-[1.08em] -rotate-6 rounded-full object-cover align-[-0.18em]"
            />
            solomon.
          </span>
        </span>
        <span className="mt-3 block max-w-[24ch] text-(--color-ink-soft) md:mt-2.5">
          i&apos;m an <span className="text-(--color-ink)">engineer</span>. i
          build stuff across{" "}
          <span className="text-(--color-ink)">software</span> and{" "}
          <span className="text-(--color-ink)">hardware</span>.
        </span>
      </h1>

      <div className="md:col-span-8 md:col-start-5">
        <IntroCopy />
      </div>
    </header>
  );
};
