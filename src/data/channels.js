/**
 * channels.js — AUTOMATIC channel + image builder
 *
 * Images are no longer hand-listed anywhere. This file scans the real
 * file system at build time:
 *
 *     src/assets/thumbnails/<channel-id>/<any-image-file>
 *
 * Drop a new image into a channel's folder  →  it appears in that
 * channel's grid automatically, next build/refresh.
 * Delete the image file  →  it disappears automatically.
 * A channel folder with 0 images is simply skipped — it never renders
 * an empty card/div anywhere.
 *
 * This works via Vite's `import.meta.glob`, which reads the actual
 * folder contents when the project builds — it is a real file scan,
 * not a hand-written list that can drift out of sync with reality.
 *
 * To add a brand-new channel: add its metadata in `channelsMeta.js`,
 * then create  src/assets/thumbnails/<that-id>/  and drop images in.
 */

import META from './channelsMeta.js'

// Eagerly scan every image file, one folder per channel.
// import: 'default' → resolves straight to the final built URL string.
const modules = import.meta.glob(
  '/src/assets/thumbnails/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
)

/* Group discovered files by their channel-folder name */
const imagesByChannel = {}
for (const [path, url] of Object.entries(modules)) {
  const match = path.match(/\/thumbnails\/([^/]+)\//)
  if (!match) continue
  const channelId = match[1]
  if (!imagesByChannel[channelId]) imagesByChannel[channelId] = []
  imagesByChannel[channelId].push({ path, url })
}

/* Stable, predictable order — natural sort by filename */
Object.values(imagesByChannel).forEach(list =>
  list.sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }))
)

/* Merge metadata + discovered images.
   Channels with zero images are filtered out entirely — this is the
   single point that guarantees no empty/broken card ever renders.
   portfolioCategory is forwarded from meta so thumbnails.js can use it. */
const CHANNELS = META
  .map(meta => ({
    ...meta,
    portfolioCategory: meta.portfolioCategory ?? null,
    images: (imagesByChannel[meta.id] || []).map(item => item.url),
  }))
  .filter(ch => ch.images.length > 0)

export default CHANNELS

export const CHANNEL_TYPES = [
  { id: 'all',         label: 'All'        },
  { id: 'history',     label: 'History'    },
  { id: 'animal-pov',  label: 'Animal POV' },
  { id: 'fitness',     label: 'Fitness'    },
  { id: 'tech',        label: 'Tech'       },
  { id: 'vlog',        label: 'Vlog'       },
  { id: 'health',      label: 'Health'     },
  { id: 'commentary',  label: 'Commentary' },
]
