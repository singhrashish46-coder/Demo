/**
 * thumbnails.js — flat array of EVERY individual thumbnail
 *
 * Auto-generated from channels.js. Each image becomes its own object.
 * Adding images to channels.js automatically creates new entries here.
 *
 * Result: 72 thumbnail objects (as of current data).
 *
 * Object shape:
 * {
 *   id:              string  — unique  e.g. "scribble-scholar-01"
 *   src:             string  — image path
 *   category:        string  — channel name  e.g. "Scribble Scholar"
 *   categoryId:      string  — channel id
 *   type:            string  — for filtering  e.g. "history"
 *   ytChannel:       string | null
 *   ytUrl:           string | null   — if set, renders Watch on YouTube btn
 *   description:     string | null   — optional copy shown in lightbox
 *   numInCategory:   number  — 1-based index within channel (1, 2, 3…)
 *   totalInCategory: number  — total images in the channel
 * }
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
      id:              `${ch.id}-${String(i + 1).padStart(2, '0')}`,
      src,
      category:        ch.name,
      categoryId:      ch.id,
      type:            ch.type,
      ytChannel:       ch.ytChannel ?? null,
      ytUrl,
      description,
      numInCategory:   i + 1,
      totalInCategory: total,
    }
  })
})

export default ALL_THUMBNAILS
