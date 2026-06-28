/**
 * ChannelSlider — one standalone card per project/channel
 *
 * Layout:
 *   ┌─────────────────────────────────────────────────┐
 *   │  01  PROJECT NAME                  3 / 8 images │  header
 *   ├─────────────────────────────────────────────────┤
 *   │  [←]        LARGE IMAGE (16:9)         [→]     │  image
 *   ├─────────────────────────────────────────────────┤
 *   │  ● ● ○ ○ ○ ○  ·  description text              │  footer
 *   └─────────────────────────────────────────────────┘
 *
 * - ONE image visible at a time.
 * - Left / Right arrows overlaid on image edges.
 * - Arrows: always visible on mobile, appear on card hover on desktop.
 * - Keyboard ← → when card is focused (Tab to focus).
 * - Touch swipe (touchstart / touchend).
 * - Clicking image opens ChannelLightbox at current index.
 * - Preloads next & prev images for instant navigation.
 * - Stagger scroll-reveal via Framer whileInView.
 * - 100% data-driven — pass { id, name, description, images[] }.
 */

import { useState, useEffect, useRef, useCallback, memo } from 'react'
import { motion, AnimatePresence }                          from 'framer-motion'
import { useAppContext }                                    from '@contexts/AppContext'

/* ── Slide variants (simultaneous enter + exit via absolute position) ── */
const SLIDE = {
  enter : (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
  center: {
    x: 0, opacity: 1,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
  exit  : (d) => ({
    x: d > 0 ? '-80%' : '80%', opacity: 0, scale: 0.97,
    transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
  }),
}

/* ── Arrow button ────────────────────────────────────────────────────── */
const ArrowBtn = ({ dir, onClick, disabled }) => (
  <motion.button
    onClick={(e) => { e.stopPropagation(); onClick() }}
    disabled={disabled}
    whileHover={!disabled ? { scale: 1.1, backgroundColor: 'rgba(255,212,0,0.15)', borderColor: 'rgba(255,212,0,0.5)' } : {}}
    whileTap={!disabled ? { scale: 0.88 } : {}}
    aria-label={dir === 'left' ? 'Previous image' : 'Next image'}
    className="cs-arrow"
    style={{
      position        : 'absolute',
      top             : '50%',
      [dir === 'left' ? 'left' : 'right']: '14px',
      transform       : 'translateY(-50%)',
      zIndex          : 6,
      width           : '44px',
      height          : '44px',
      borderRadius    : '50%',
      border          : '1px solid rgba(255,255,255,0.22)',
      background      : 'rgba(0,0,0,0.62)',
      color           : '#fff',
      display         : 'flex',
      alignItems      : 'center',
      justifyContent  : 'center',
      cursor          : disabled ? 'not-allowed' : 'pointer',
      backdropFilter  : 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      transition      : 'background 0.18s, border-color 0.18s',
      WebkitTapHighlightColor: 'transparent',
      flexShrink      : 0,
      opacity         : disabled ? 0.3 : 1,
    }}
  >
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      {dir === 'left'
        ? <path d="M11 4L6 9L11 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        : <path d="M7 4L12 9L7 14"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>}
    </svg>
  </motion.button>
)

/* ── Main component ──────────────────────────────────────────────────── */
const ChannelSlider = memo(({ channel, cardNumber }) => {
  const { openLightbox } = useAppContext()
  const { name, description, images } = channel
  const total   = images.length
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const cardRef  = useRef(null)
  const touchX   = useRef(null)

  /* Navigation */
  const next  = useCallback(() => { setDir(1);  setIdx((i) => (i + 1) % total) }, [total])
  const prev  = useCallback(() => { setDir(-1); setIdx((i) => (i - 1 + total) % total) }, [total])
  const goTo  = useCallback((i) => { setDir(i > idx ? 1 : -1); setIdx(i) }, [idx])

  /* Preload adjacent */
  useEffect(() => {
    const pre = (i) => {
      if (i >= 0 && i < total) { const im = new window.Image(); im.src = images[i] }
    }
    pre(idx + 1); pre(idx - 1)
  }, [idx, images, total])

  /* Keyboard (when card is focused) */
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const handler = (e) => {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); prev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); next() }
    }
    el.addEventListener('keydown', handler)
    return () => el.removeEventListener('keydown', handler)
  }, [next, prev])

  /* Touch swipe */
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd   = (e) => {
    if (touchX.current === null) return
    const delta = touchX.current - e.changedTouches[0].clientX
    if (Math.abs(delta) > 44) delta > 0 ? next() : prev()
    touchX.current = null
  }

  const numStr = String(cardNumber).padStart(2, '0')

  return (
    <motion.article
      ref={cardRef}
      tabIndex={0}
      aria-label={`${name} — ${idx + 1} of ${total}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="cs-card"
      style={{
        borderRadius : '22px',
        overflow     : 'hidden',
        background   : 'var(--bg-raised)',
        border       : '1px solid var(--b1)',
        outline      : 'none',
        position     : 'relative',
        transition   : 'border-color 0.28s ease, box-shadow 0.28s ease',
      }}
    >

      {/* ── HEADER ─────────────────────────────────────────────────── */}
      <div style={{
        display         : 'flex',
        alignItems      : 'center',
        justifyContent  : 'space-between',
        padding         : '16px clamp(16px, 2.5vw, 24px)',
        borderBottom    : '1px solid var(--b2)',
        gap             : '12px',
      }}>
        {/* Number + Name */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
          <span style={{
            fontFamily    : '"Space Mono", monospace',
            fontSize      : '11px',
            letterSpacing : '0.12em',
            color         : 'var(--yellow)',
            fontWeight    : 700,
            flexShrink    : 0,
          }}>
            {numStr}
          </span>
          <h3 style={{
            fontFamily    : '"Syne", sans-serif',
            fontWeight    : 800,
            fontSize      : 'clamp(16px, 2vw, 22px)',
            letterSpacing : '-0.03em',
            color         : 'var(--t1)',
            lineHeight    : 1,
            overflow      : 'hidden',
            textOverflow  : 'ellipsis',
            whiteSpace    : 'nowrap',
          }}>
            {name}
          </h3>
        </div>

        {/* Counter */}
        <div style={{
          display     : 'flex',
          alignItems  : 'center',
          gap         : '10px',
          flexShrink  : 0,
        }}>
          <span style={{
            fontFamily    : '"Space Mono", monospace',
            fontSize      : '11px',
            color         : 'var(--t3)',
            letterSpacing : '0.06em',
          }}>
            <b style={{ color: 'var(--yellow)', fontWeight: 700 }}>{idx + 1}</b>
            {' / '}
            {total}
          </span>
        </div>
      </div>

      {/* ── IMAGE STAGE ────────────────────────────────────────────── */}
      <div
        onClick={() => openLightbox(images, idx, name)}
        style={{
          position    : 'relative',
          aspectRatio : '16 / 9',
          overflow    : 'hidden',
          background  : 'var(--bg-card)',
          cursor      : 'zoom-in',
        }}
      >
        {/* Sliding images */}
        <AnimatePresence custom={dir} initial={false}>
          <motion.img
            key        = {images[idx] + idx}
            src        = {images[idx]}
            alt        = {`${name} — thumbnail ${idx + 1}`}
            loading    = "lazy"
            draggable  = "false"
            custom     = {dir}
            variants   = {SLIDE}
            initial    = "enter"
            animate    = "center"
            exit       = "exit"
            onLoad     = {(e) => { e.target.style.opacity = '1' }}
            style={{
              position          : 'absolute',
              inset             : 0,
              width             : '100%',
              height            : '100%',
              objectFit         : 'cover',
              display           : 'block',
              userSelect        : 'none',
              WebkitUserSelect  : 'none',
              opacity           : 0,
              transition        : 'opacity 0.35s ease',
            }}
          />
        </AnimatePresence>

        {/* Dark gradient top + bottom (depth) */}
        <div
          aria-hidden="true"
          style={{
            position       : 'absolute',
            inset          : 0,
            pointerEvents  : 'none',
            background     : 'linear-gradient(to bottom, rgba(0,0,0,0.18) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.35) 100%)',
            zIndex         : 2,
          }}
        />

        {/* Prev arrow */}
        <ArrowBtn dir="left"  onClick={prev} disabled={total < 2} />

        {/* Next arrow */}
        <ArrowBtn dir="right" onClick={next} disabled={total < 2} />

        {/* Click-to-expand hint (top right) */}
        <div style={{
          position       : 'absolute',
          top            : '12px',
          right          : '12px',
          zIndex         : 6,
          background     : 'rgba(0,0,0,0.65)',
          backdropFilter : 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          border         : '1px solid rgba(255,255,255,0.14)',
          borderRadius   : '8px',
          padding        : '4px 10px',
          fontFamily     : '"Space Mono", monospace',
          fontSize       : '9.5px',
          letterSpacing  : '0.08em',
          color          : 'rgba(255,255,255,0.65)',
          pointerEvents  : 'none',
          display        : 'flex',
          alignItems     : 'center',
          gap            : '5px',
        }}>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 5h8M5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          expand
        </div>
      </div>

      {/* ── FOOTER: dots + description ─────────────────────────────── */}
      <div style={{
        padding    : 'clamp(12px, 1.8vw, 18px) clamp(16px, 2.5vw, 24px)',
        display    : 'flex',
        alignItems : 'center',
        flexWrap   : 'wrap',
        gap        : '12px',
        borderTop  : '1px solid var(--b2)',
      }}>
        {/* Dot indicators — max 12 */}
        {total <= 12 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', flexShrink: 0 }}>
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                style={{
                  height      : '5px',
                  width       : i === idx ? '20px' : '5px',
                  borderRadius: '999px',
                  background  : i === idx ? 'var(--yellow)' : 'rgba(255,255,255,0.22)',
                  border      : 'none',
                  cursor      : 'pointer',
                  padding     : 0,
                  transition  : 'width 0.3s ease, background 0.3s ease',
                  WebkitTapHighlightColor: 'transparent',
                }}
              />
            ))}
          </div>
        )}

        {/* Count for large sets */}
        {total > 12 && (
          <span style={{
            fontFamily    : '"Space Mono", monospace',
            fontSize      : '10px',
            letterSpacing : '0.08em',
            color         : 'var(--t3)',
          }}>
            {total} images
          </span>
        )}

        {/* Description */}
        {description && (
          <p style={{
            fontFamily    : '"Inter", sans-serif',
            fontSize      : '12.5px',
            color         : 'var(--t3)',
            letterSpacing : '-0.01em',
            lineHeight    : 1.5,
            flex          : 1,
            minWidth      : 0,
          }}>
            {description}
          </p>
        )}
      </div>

    </motion.article>
  )
})

ChannelSlider.displayName = 'ChannelSlider'
export default ChannelSlider
