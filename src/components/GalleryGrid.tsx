import { useState } from 'react'
import type { GalleryImage } from '../data/siteData'

const categories = ['All', 'Haircuts', 'Beard Styles', 'Shop Interior'] as const
type Category = (typeof categories)[number]

type GalleryGridProps = {
  images: GalleryImage[]
  showFilters?: boolean
  limit?: number
}

export function GalleryGrid({
  images,
  showFilters = true,
  limit,
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('All')
  const filteredImages = images.filter(
    (image) => activeCategory === 'All' || image.category === activeCategory,
  )
  const visibleImages = limit ? filteredImages.slice(0, limit) : filteredImages

  return (
    <>
      {showFilters && (
        <div className="gallery-filters" aria-label="Filter gallery by category">
          {categories.map((category) => (
            <button
              className="filter-button"
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      )}
      <div className="gallery-grid" aria-live="polite">
        {visibleImages.map((image) => (
          <figure className="gallery-item" key={image.title}>
            <img
              className="gallery-image"
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
            <figcaption className="gallery-caption">
              <span>{image.title}</span>
              <small>{image.category}</small>
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}
