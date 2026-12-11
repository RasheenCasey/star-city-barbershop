import { usePageMeta } from '../hooks/usePageMeta'
import { galleryImages } from '../data/siteData'
import { GalleryGrid } from '../components/GalleryGrid'
import { PageIntro } from '../components/PageIntro'

export function GalleryPage() {
  usePageMeta(
    'Gallery',
    'Browse haircut, beard style, and shop interior image placeholders in the fictional Star City Barbershop portfolio gallery.',
  )

  return (
    <>
      <PageIntro
        eyebrow="A look around"
        title="The work speaks for itself."
        description="A visual collection of haircut inspiration, beard details, and imagined shop moments. Filter by category to explore."
      />
      <section className="section section--cream">
        <div className="container">
          <div className="notice-box" role="note">
            Demonstration gallery: these stock photographs are replaceable
            placeholders and do not depict an actual Star City business or team.
          </div>
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </>
  )
}
