import type { LucideIcon } from 'lucide-react'
import { Scissors, UserRound, Sparkles, Crown } from 'lucide-react'

export type Service = {
  name: string
  description: string
  price: string
  duration: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    name: 'Haircut',
    description: 'A considered cut, finished to suit your everyday style.',
    price: '$30',
    duration: '45 min',
    icon: Scissors,
  },
  {
    name: 'Beard Trim',
    description: 'A clean shape and precise lines for a well-kept finish.',
    price: '$20',
    duration: '30 min',
    icon: UserRound,
  },
  {
    name: 'Haircut & Beard',
    description: 'A complete refresh, tailored from crown to neckline.',
    price: '$45',
    duration: '60 min',
    icon: Sparkles,
  },
  {
    name: 'Premium Grooming',
    description: 'The full ritual with extra time for the finer details.',
    price: '$60',
    duration: '75 min',
    icon: Crown,
  },
]

export type Barber = {
  name: string
  specialty: string
  bio: string
  image: string
  imageAlt: string
}

export const barbers: Barber[] = [
  {
    name: 'Marcus Reed',
    specialty: 'Classic cuts & fades',
    bio: 'A detail-focused barber with a soft spot for timeless shapes and clean, modern finishes.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Portrait of a fictional barber, Marcus Reed',
  },
  {
    name: 'Andre Collins',
    specialty: 'Beard design & texture',
    bio: 'Bringing patience, precision, and an eye for natural texture to every chair-side consultation.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Portrait of a fictional barber, Andre Collins',
  },
  {
    name: 'Elias Brooks',
    specialty: 'Scissor work & styling',
    bio: 'Inspired by old-school craft, Elias makes considered styling feel effortless and personal.',
    image:
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Portrait of a fictional barber, Elias Brooks',
  },
]

export type GalleryImage = {
  src: string
  alt: string
  title: string
  category: 'Haircuts' | 'Beard Styles' | 'Shop Interior'
}

export const galleryImages: GalleryImage[] = [
  {
    src: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=85',
    alt: 'Barber carefully shaping a haircut in a studio',
    title: 'The modern classic',
    category: 'Haircuts',
  },
  {
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85',
    alt: 'Barber trimming a client’s hair with clippers',
    title: 'Precision in progress',
    category: 'Haircuts',
  },
  {
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85',
    alt: 'Close detail of a neat beard and haircut',
    title: 'Clean lines',
    category: 'Beard Styles',
  },
  {
    src: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=900&q=85',
    alt: 'Traditional barber tools arranged in a barbershop',
    title: 'Tools of the trade',
    category: 'Shop Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1593702275687-f8b402bf1fb5?auto=format&fit=crop&w=900&q=85',
    alt: 'Barbershop chair and warm interior details',
    title: 'A seat in the chair',
    category: 'Shop Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=900&q=85',
    alt: 'Finished hairstyle with a carefully shaped beard',
    title: 'A sharper finish',
    category: 'Beard Styles',
  },
]

export const serviceOptions = services.map(({ name }) => name)
export const barberOptions = ['No preference', ...barbers.map(({ name }) => name)]
