export default function SectionHeading({ title, subtitle, children, as: Tag = 'h2' }) {
  return <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
    <Tag className="max-w-[820px] text-[clamp(28px,3.4vw,40px)] font-normal leading-[1.25]">
      <span className="block text-fg">{title}</span>
      {subtitle && <span className="block text-fg-2">{subtitle}</span>}
    </Tag>
    {children}
  </div>;
}
