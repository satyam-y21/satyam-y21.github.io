export function SectionHeading({ as: Heading = 'h2', eyebrow, title, description, id, align = 'left' }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : ''

  return (
    <header className={`max-w-2xl ${alignment}`}>
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <Heading id={id} className="font-display text-3xl font-semibold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl">
        {title}
      </Heading>
      {description && <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{description}</p>}
    </header>
  )
}
