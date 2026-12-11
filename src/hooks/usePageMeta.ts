import { useEffect } from 'react'

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = `${title} | Star City Barbershop`
    const metaDescription = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    metaDescription?.setAttribute('content', description)
  }, [title, description])
}
