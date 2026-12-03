type BrandProps = { inverted?: boolean }

export function Brand({ inverted = false }: BrandProps) {
  return (
    <a className={`brand ${inverted ? 'brand--inverted' : ''}`} href="#top" aria-label="Target Learning home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="6"/><circle cx="16" cy="16" r="2"/></svg>
      </span>
      <span>Target<span>Learning</span></span>
    </a>
  )
}
