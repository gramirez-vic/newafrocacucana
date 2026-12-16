export default function InternalPageHero({
  title,
  subtitle,
  eyebrow = 'Afrocaucana de Aguas · Puerto Tejada',
  image,
  imageAlt = ''
}) {
  return (
    <section className={`internal-hero${image ? ' internal-hero--image' : ''}`} aria-labelledby="internal-page-title">
      {image && (
        <>
          <img className="internal-hero__image" src={image} alt={imageAlt} fetchPriority="high" />
          <div className="internal-hero__shade" aria-hidden="true" />
        </>
      )}
      <div className="internal-shell internal-hero__inner">
        <p className="internal-eyebrow internal-eyebrow--light" data-reveal>
          <span /> {eyebrow}
        </p>
        <h1 id="internal-page-title" data-reveal>{title}</h1>
        <p className="internal-hero__description" data-reveal>{subtitle}</p>
      </div>
      <div className="internal-hero__ornament" aria-hidden="true" />
    </section>
  )
}
