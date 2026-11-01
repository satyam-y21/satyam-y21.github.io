export function SurfaceCard({ as: Element = 'div', interactive = false, padding = 'p-6', className = '', children, ...props }) {
  const interaction = interactive ? 'transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/50' : ''
  return (
    <Element className={`surface-card ${padding} ${interaction} ${className}`} {...props}>
      {children}
    </Element>
  )
}
