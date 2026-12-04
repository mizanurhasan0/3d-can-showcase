import type { ReactNode } from "react";

type SectionHeadingProps = {
  id: string;
  title: string;
  children?: ReactNode;
};

/** Big Sakana title + short text, used by the sections after the scroll story. */
export function SectionHeading({ id, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-32 flex flex-col gap-12 lg:mb-64 lg:flex-row lg:items-end lg:justify-between">
      <h2
        id={id}
        className="reveal font-display fs-64 leading-[0.93] tracking-[-0.03em] text-brand lg:fs-160"
      >
        {title}
      </h2>
      {children && (
        <p className="reveal max-w-340 fs-15 leading-[1.5] text-white/70 uppercase lg:max-w-464 lg:fs-ui-16">
          {children}
        </p>
      )}
    </div>
  );
}
