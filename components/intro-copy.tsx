import accavePng from "@/assets/accave.png";

import { InlineMark } from "./inline-mark";
import { SolenoidName } from "./solenoid-name";

export const IntroCopy = () => {
  return (
    <div className="prose-lead max-w-[64ch]">
      <p>
        online i go by <SolenoidName />. lately i&apos;ve been building{" "}
        <InlineMark
          src="/content/projects/pond/logo.svg"
          href="/projects/pond"
          alt="pond"
          darkBackdrop
        >
          pond
        </InlineMark>
        ,{" "}
        <InlineMark
          src="/content/projects/workbench/logo.svg"
          href="/projects/workbench"
          alt="workbench"
        >
          workbench
        </InlineMark>
        , and{" "}
        <InlineMark
          src="/content/projects/kai/logo.png"
          href="/projects/kai"
          alt="kai"
        >
          kai
        </InlineMark>
        , plus contributing to open source. before software i animated lessons
        at{" "}
        <InlineMark src={accavePng} href="https://accave.com" alt="accave">
          accave
        </InlineMark>
        .
      </p>
    </div>
  );
};
