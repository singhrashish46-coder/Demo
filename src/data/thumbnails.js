/**
 * thumbnails.js — flat array of EVERY individual thumbnail
 *
 * Auto-generated from channels.js. Each thumbnail now also carries
 * portfolioCategory (from channelsMeta) for the Thumbnails tab filtering.
 */

import CHANNELS from './channels.js'

const normalise = (img) => {
  if (typeof img === 'string') {
    return { src: img, ytUrl: null, description: null }
  }
  return {
    src:         img.src,
    ytUrl:       img.ytUrl        ?? null,
    description: img.description  ?? null,
  }
}

const ALL_THUMBNAILS = CHANNELS.flatMap((ch) => {
  const total = ch.images.length
  return ch.images.map((img, i) => {
    const { src, ytUrl, description } = normalise(img)
    return {
      id:                `${ch.id}-${String(i + 1).padStart(2, '0')}`,
      src,
      category:          ch.name,
      categoryId:        ch.id,
      type:              ch.type,
      portfolioCategory: ch.portfolioCategory ?? null,
      ytChannel:         ch.ytChannel ?? null,
      ytUrl,
      description,
      numInCategory:     i + 1,
      totalInCategory:   total,
    }
  })
})

export default ALL_THUMBNAILS
