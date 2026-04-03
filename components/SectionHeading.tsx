interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  blurb?: string;
}

export default function SectionHeading({ eyebrow, title, blurb }: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-duck-green">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight text-white md:text-4xl">{title}</h2>
      {blurb ? <p className="mt-4 text-base leading-7 text-duck-mute md:text-lg">{blurb}</p> : null}
    </div>
  );
}
