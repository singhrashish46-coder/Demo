/**
 * ChannelCard — compact grid card, one per channel
 *
 * Matches reference exactly:
 *  ┌──────────────────────────────┐
 *  │                              │
 *  │   Cover image (16:9, fill)   │
 *  │                              │
 *  ├──────────────────────────────┤
 *  │ Channel Name...   THUMBNAILS │
 *  └──────────────────────────────┘
 *
 * Click → opens ChannelLightbox at index 0
 * All navigation (arrows, swipe, keyboard) lives inside the lightbox
 */

import { memo }          from 'react'
import { motion }        from 'framer-motion'
import { useAppContext } from '@contexts/AppContext'

const ChannelCard = memo(({ channel, revealDelay = 0 }) => {
  const { openLightbox } = useAppContext()
  const cover = channel.images[0]
  const count = channel.images.length

  return (
    <motion.article
      onClick={() => openLightbox(channel.images, 0, channel.name)}
      onKeyDown={e => e.key === 'Enter' && openLightbox(channel.images, 0, channel.name)}
      tabIndex={0}
      role="button"
      aria-label={`${channel.name} — ${count} thumbnails`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: revealDelay, ease: [0.22, 1, 0.36, 1] }}
      whileTap={{ scale: 0.97 }}
      className="cc-card"
      style={{
        borderRadius:   '14px',
        overflow:       'hidden',
        cursor:         'pointer',
        background:     '#12161F',
        border:         '1px solid rgba(255,255,255,0.07)',
        outline:        'none',
        display:        'flex',
        flexDirection:  'column',
        transition:     'transform 0.28s cubic-bezier(.22,1,.36,1), box-shadow 0.28s ease, border-color 0.28s ease',
        willChange:     'transform',
      }}
    >
      {/* ── Cover image ─────────────────────────────────────────── */}
      <div style={{ position: 'relative', aspectRatio: '16 / 9', overflow: 'hidden', background: '#0d1020' }}>
        <img
          src={cover}
          alt={channel.name}
          loading="lazy"
          draggable="false"
          onLoad={e => { e.target.style.opacity = '1' }}
          className="cc-img"
          style={{
            width:     '100%',
            height:    '100%',
            objectFit: 'cover',
            display:   'block',
            opacity:   0,
            transition: 'opacity 0.4s ease, transform 0.5s cubic-bezier(.22,1,.36,1)',
            willChange: 'transform',
          }}
        />

        {/* Hover overlay — "View N images ↗" pill */}
        <div className="cc-overlay" style={{
          position:       'absolute', inset: 0,
          background:     'linear-gradient(to top, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.45) 40%, transparent 75%)',
          display:        'flex', flexDirection: 'column',
          alignItems:     'center', justifyContent: 'flex-end',
          padding:        '14px', gap: '5px',
          opacity:        0,
          transition:     'opacity 0.25s ease',
        }}>
          <span style={{
            fontFamily:    '"Space Mono", monospace', fontSize: '10px',
            fontWeight:    700, letterSpacing: '0.1em', textTransform: 'uppercase',
            color:         '#000', background: '#FFD400',
            padding:       '6px 16px', borderRadius: '999px',
            boxShadow:     '0 0 20px rgba(255,212,0,0.45)',
          }}>
            View {count} image{count > 1 ? 's' : ''} ↗
          </span>
        </div>

        {/* Count badge (always visible) */}
        <div style={{
          position:      'absolute', top: '10px', right: '10px',
          background:    'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
          border:        '1px solid rgba(255,255,255,0.14)',
          borderRadius:  '6px', padding: '3px 8px',
          fontFamily:    '"Space Mono", monospace', fontSize: '9px',
          color:         'rgba(255,255,255,0.7)', letterSpacing: '0.06em',
          pointerEvents: 'none',
        }}>
          {count}
        </div>
      </div>

      {/* ── Footer: name + badge ──────────────────────────────────── */}
      <div
        className="cc-footer"
        style={{
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          padding:        '12px 14px',
          gap:            '8px',
          background:     '#12161F',
          transition:     'background 0.22s ease',
          flexShrink:     0,
        }}
      >
        <span style={{
          fontFamily:    '"Syne", sans-serif', fontWeight: 800,
          fontSize:      'clamp(13px, 1.2vw, 15px)', letterSpacing: '-0.02em',
          color:         '#F5F5F7', lineHeight: 1.2,
          overflow:      'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
          flex:          1, minWidth: 0,
        }}>
          {channel.name}
        </span>
        <span style={{
          fontFamily:    '"Space Mono", monospace', fontSize: '9px',
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color:         'rgba(255,255,255,0.35)',
          flexShrink:    0, whiteSpace: 'nowrap',
          transition:    'color 0.22s ease',
        }}
          className="cc-badge"
        >
          THUMBNAILS
        </span>
      </div>
    </motion.article>
  )
})

ChannelCard.displayName = 'ChannelCard'
export default ChannelCard
