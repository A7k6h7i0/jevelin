interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
  light?: boolean
  align?: 'left' | 'center'
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  light = false,
  align = 'center',
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 md:mb-20 lg:mb-24 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      <p className={`section-label mb-3 ${light ? 'text-jevelin-coral' : ''}`}>{label}</p>
      <h2
        className={`section-title ${light ? 'text-white' : 'text-jevelin-dark'}`}
        dangerouslySetInnerHTML={{ __html: title }}
      />
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-sm leading-relaxed ${light ? 'text-white/70' : 'text-jevelin-gray'} ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
