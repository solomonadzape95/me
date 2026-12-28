import { SolenoidName } from "./solenoid-name";

export const IntroCopy = () => {
  return (
    <div className="max-w-[66ch] space-y-4 text-[1.02rem] leading-relaxed text-(--color-ink-soft)">
      <p>
        i&apos;m known as <SolenoidName /> on the internet. i&apos;m a software
        engineer in nigeria. i like building things and solving problems,
        especially when the result helps people and feels good enough that
        they want to keep using it.
      </p>
      <p>
        lately, i&apos;ve been working across real-time markets, onchain
        products, games, and local-first tools — mostly with typescript,
        next.js, and rust.
      </p>
    </div>
  );
};
