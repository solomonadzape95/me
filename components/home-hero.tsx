import { Avatar } from "./avatar";
import { IntroCopy } from "./intro-copy";

export const HomeHero = () => {
  return (
    <header className="grid grid-cols-1 gap-y-8 md:grid-cols-12">
      <h1 className="page-title md:col-span-11">
        <span className="block text-(--color-ink-soft)">
          hey, i&apos;m{" "}
          <span className="inline-flex items-center gap-[0.2em] whitespace-nowrap align-baseline text-(--color-ink)">
            <Avatar size={44} className="-rotate-6" />
            solomon.
          </span>
        </span>
        <span className="mt-2 block text-(--color-ink-soft)">
          i&apos;m an <span className="text-(--color-ink)">engineer</span>. i
          build stuff
        </span>
        <span className="block text-(--color-ink-soft)">
          across <span className="text-(--color-ink)">software</span> and{" "}
          <span className="text-(--color-ink)">hardware</span>.
        </span>
      </h1>

      <div className="md:col-span-8 md:col-start-5">
        <IntroCopy />
      </div>
    </header>
  );
};
