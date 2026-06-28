/**
 * ChannelLightbox — fullscreen lightbox for channel thumbnails
 *
 * Receives:  images[], startIndex, title, isOpen, onClose
 * Features:  ← → arrows · keyboard · touch swipe · dot indicators
 *            preload adjacent · smooth slide+fade · always-visible ✕
 * Portal:    renders into document.body to escape stacking contexts
 */

import { createPortal }                        from 'react-dom'
import { useEffect, useCallback, useRef,
         useState, useMemo }                   from 'react'
import { motion, AnimatePresence }             from 'framer-motion'

/* ── Slide variants ──────────────────────────────────────────────────── */
const SLIDE = {
  enter: d => ({ x: d > 0 ? '100%' : '-100%', opacity: 0, scale: 0.95 }),
  center: { x: 0, opacity: 1, scale: 1, transition: { duration: 0.38, ease: [0.22,1,0.36,1] } },
  exit:   d => ({ x: d > 0 ? '-60%' : '60%', opacity: 0, scale: 0.95, transition: { duration: 0.28, ease: [0.22,1,0.36,1] } }),
}

const Chevron = ({ dir }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    {dir === 'left'
      ? <path d="M13 5L7 10L13 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      : <path d="M7 5L13 10L7 15"  stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>}
  </svg>
)

const ChannelLightbox = ({ images = [], startIndex = 0, title = '', isOpen, onClose }) => {
  const [idx, setIdx] = useState(startIndex)
  const [dir, setDir] = useState(1)
  const savedY  = useRef(0)
  const touchX  = useRef(null)

  /* Sync index when lightbox opens with a new startIndex */
  useEffect(() => { if (isOpen) setIdx(startIndex) }, [isOpen, startIndex])

  /* Preload adjacent */
  useEffect(() => {
    const pre = i => { if (i >= 0 && i < images.length) { const im = new window.Image(); im.src = images[i] } }
    pre(idx + 1); pre(idx - 1)
  }, [idx, images])

  const next = useCallback(() => { setDir(1);  setIdx(i => (i+1) % images.length)  }, [images.length])
  const prev = useCallback(() => { setDir(-1); setIdx(i => (i-1+images.length) % images.length) }, [images.length])

  /* Keyboard */
  useEffect(() => {
    if (!isOpen) return
    const fn = e => {
      if (e.key === 'ArrowRight') next()
      else if (e.key === 'ArrowLeft') prev()
      else if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', fn)
    return () => window.removeEventListener('keydown', fn)
  }, [isOpen, next, prev, onClose])

  /* iOS scroll lock */
  useEffect(() => {
    if (!isOpen) return
    const y = window.scrollY; savedY.current = y
    Object.assign(document.body.style, { position:'fixed', top:`-${y}px`, left:'0', right:'0', width:'100%', overflow:'hidden' })
    return () => {
      Object.assign(document.body.style, { position:'', top:'', left:'', right:'', width:'', overflow:'' })
      window.scrollTo({ top: y, behavior: 'instant' })
    }
  }, [isOpen])

  /* Swipe */
  const onTS = e => { touchX.current = e.touches[0].clientX }
  const onTE = e => {
    if (touchX.current === null) return
    const d = touchX.current - e.changedTouches[0].clientX
    if (Math.abs(d) > 44) d > 0 ? next() : prev()
    touchX.current = null
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div key="lb-bg"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            style={{ position:'fixed', inset:0, zIndex:9000, background:'rgba(0,0,0,0.96)', backdropFilter:'blur(20px)', WebkitBackdropFilter:'blur(20px)' }}
          />
        )}
      </AnimatePresence>

      {/* Shell — NOT Framer-animated so no stacking-context trap */}
      {isOpen && images.length > 0 && (
        <div
          role="dialog" aria-modal="true"
          aria-label={`${title} — ${idx+1} of ${images.length}`}
          onTouchStart={onTS} onTouchEnd={onTE}
          style={{ position:'fixed', inset:0, zIndex:9001, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'0 clamp(12px,4vw,80px)' }}
        >
          {/* Top bar */}
          <div style={{ position:'absolute', top:0, left:0, right:0, height:'64px', display:'flex', alignItems:'center', justifyContent:'space-between', padding:'0 clamp(16px,3vw,28px)', zIndex:5 }}>
            {/* Counter */}
            <span style={{ fontFamily:'"Space Mono",monospace', fontSize:'12px', letterSpacing:'0.06em', color:'rgba(255,255,255,0.4)' }}>
              <b style={{ color:'#FFD400' }}>{idx+1}</b> / {images.length}
            </span>
            {/* Title */}
            <span style={{ fontFamily:'"Syne",sans-serif', fontWeight:700, fontSize:'14px', letterSpacing:'-0.02em', color:'rgba(255,255,255,0.55)', flex:1, textAlign:'center', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap', padding:'0 16px' }}>
              {title}
            </span>
            {/* Close */}
            <motion.button
              onClick={e => { e.stopPropagation(); onClose() }}
              whileHover={{ scale:1.08, backgroundColor:'rgba(255,212,0,0.15)', borderColor:'rgba(255,212,0,0.5)' }}
              whileTap={{ scale:0.88 }}
              aria-label="Close (Esc)"
              style={{ width:'40px', height:'40px', borderRadius:'50%', border:'1px solid rgba(255,255,255,0.2)', background:'rgba(255,255,255,0.07)', color:'#fff', fontSize:'16px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', backdropFilter:'blur(8px)', transition:'background 0.18s, border-color 0.18s', WebkitTapHighlightColor:'transparent' }}
            >✕</motion.button>
          </div>

          {/* Image stage */}
          <div style={{ position:'relative', width:'100%', maxWidth:'1100px', height:'calc(100dvh - 140px)', display:'flex', alignItems:'center' }}>
            {/* Prev */}
            {images.length > 1 && (
              <motion.button onClick={e => { e.stopPropagation(); prev() }}
                whileHover={{ scale:1.1, backgroundColor:'rgba(255,212,0,0.12)', borderColor:'rgba(255,212,0,0.4)' }}
                whileTap={{ scale:0.88 }}
                aria-label="Previous"
                style={{ position:'absolute', left:0, zIndex:10, width:'clamp(40px,5vw,52px)', height:'clamp(40px,5vw,52px)', borderRadius:'50%', border:'1px solid rgba(255,255,255,0.15)', background:'rgba(255,255,255,0.07)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', backdropFilter:'blur(8px)', transition:'background 0.18s, border-color 0.18s', WebkitTapHighlightColor:'transparent' }}
              ><Chevron dir="left" /></motion.button>
            )}

            {/* Viewport */}
            <div style={{ flex:1, height:'100%', position:'relative', overflow:'hidden', margin: images.length > 1 ? '0 clamp(52px,6vw,72px)' : '0', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <AnimatePresence custom={dir} initial={false}>
                <motion.div key={idx} custom={dir} variants={SLIDE} initial="enter" animate="center" exit="exit"
                  style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center' }}
                >
                  <img src={images[idx]} alt={`${title} — ${idx+1}`} draggable="false"
                    style={{ maxWidth:'100%', maxHeight:'100%', width:'auto', height:'auto', objectFit:'contain', borderRadius:'clamp(8px,1vw,14px)', display:'block', userSelect:'none', WebkitUserSelect:'none', boxShadow:'0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)' }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next */}
            {images.length > 1 && (
              <motion.button onClick={e => { e.stopPropagation(); next() }}
                whileHover={{ scale:1.1, backgroundColor:'rgba(255,212,0,0.12)', borderColor:'rgba(255,212,0,0.4)' }}
                whileTap={{ scale:0.88 }}
                aria-label="Next"
                style={{ position:'absolute', right:0, zIndex:10, width:'clamp(40px,5vw,52px)', height:'clamp(40px,5vw,52px)', borderRadius:'50%', border:'1px solid rgba(255,255,255,0.15)', background:'rgba(255,255,255,0.07)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', backdropFilter:'blur(8px)', transition:'background 0.18s, border-color 0.18s', WebkitTapHighlightColor:'transparent' }}
              ><Chevron dir="right" /></motion.button>
            )}
          </div>

          {/* Dot indicators */}
          {images.length > 1 && images.length <= 12 && (
            <div style={{ position:'absolute', bottom:'20px', display:'flex', alignItems:'center', gap:'6px', zIndex:5 }}>
              {images.map((_,i) => (
                <button key={i} onClick={e => { e.stopPropagation(); setDir(i > idx ? 1 : -1); setIdx(i) }}
                  aria-label={`Image ${i+1}`}
                  style={{ height:'5px', width: i===idx ? '22px' : '5px', borderRadius:'999px', background: i===idx ? '#FFD400' : 'rgba(255,255,255,0.25)', border:'none', cursor:'pointer', padding:0, transition:'width 0.3s ease, background 0.3s ease', WebkitTapHighlightColor:'transparent' }}
                />
              ))}
            </div>
          )}
          {/* Count for large sets */}
          {images.length > 12 && (
            <p style={{ position:'absolute', bottom:'20px', fontFamily:'"Space Mono",monospace', fontSize:'10px', letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(255,255,255,0.22)' }}>
              Esc to close · ← → to navigate
            </p>
          )}
        </div>
      )}
    </>,
    document.body
  )
}

export default ChannelLightbox
