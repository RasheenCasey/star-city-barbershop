type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
        <div className="page-breadcrumb" aria-label="Breadcrumb">
          Star City <span aria-hidden="true">/</span> {title}
        </div>
      </div>
    </section>
  )
}
