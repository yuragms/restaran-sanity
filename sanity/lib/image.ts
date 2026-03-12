import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'
import { dataset, projectId } from '../env'

const imageBuilder = createImageUrlBuilder({ projectId, dataset })

export function urlFor(source: SanityImageSource | undefined) {
  if (!source) return ''
  return imageBuilder.image(source)
}

/** Returns a URL string. Use when you need width/height. Returns '' if source is falsy. */
export function urlForImage(
  source: SanityImageSource | undefined,
  width?: number,
  height?: number
): string {
  if (!source) return ''
  let b = imageBuilder.image(source)
  if (width != null) b = b.width(width)
  if (height != null) b = b.height(height)
  return b.url()
}
