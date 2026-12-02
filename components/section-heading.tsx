import React from "react";

type Props = { eyebrow?: string; children: React.ReactNode; description?: string };

export default function SectionHeading({ eyebrow, children, description }: Props) {
  return (
    <div className="mb-10 md:mb-14">
      {eyebrow && <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>}
      <h2 className="max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-5xl">{children}</h2>
      {description && <p className="mt-4 max-w-2xl text-base leading-7 text-slate-400 md:text-lg">{description}</p>}
    </div>
  );
}
