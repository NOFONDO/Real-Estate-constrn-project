export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`max-w-2xl mb-12 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="text-3xl md:text-4xl font-semibold text-stone-900 leading-tight">{title}</h2>
      {description && <p className="mt-4 text-stone-500 leading-relaxed">{description}</p>}
    </div>
  );
}
