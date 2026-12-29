import accavePng from "@/assets/accave.png";

import { InlineMark } from "./inline-mark";
import { SolenoidName } from "./solenoid-name";

export const IntroCopy = () => {
  return (
    <div className="prose-lead max-w-[64ch] space-y-4">
      <p>
        i&apos;m <SolenoidName />, a software engineer in nigeria. i build{" "}
        <InlineMark
          src="/content/projects/pond/logo.svg"
          href="/projects/pond"
          alt="pond"
          darkBackdrop
        >
          pond
        </InlineMark>
        , a local-first bookmark wall;{" "}
        <InlineMark
          src="/content/projects/workbench/logo.svg"
          href="/projects/workbench"
          alt="workbench"
        >
          workbench
        </InlineMark>
        , a go terminal workbench; and{" "}
        <InlineMark
          src="/content/projects/kai/logo.png"
          href="/projects/kai"
          alt="kai"
        >
          kai
        </InlineMark>
        , a desktop assistant that runs on-device.
      </p>
      <p>
        before software i animated educational videos at{" "}
        <InlineMark src={accavePng} href="https://accave.com" alt="accave">
          accave
        </InlineMark>
        . now i care about <strong>fast local tools</strong>,{" "}
        <strong>honest interfaces</strong>, and systems that keep working when
        the network doesn&apos;t.
      </p>
    </div>
  );
};
