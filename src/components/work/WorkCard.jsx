/**
 * WorkCard — 60fps CSS-driven hover + lazy-load fade-in
 *
 * Hover:  CSS transitions only (no per-frame JS) — transform + opacity are
 *         GPU-composited, never trigger layout or paint.
 * Reveal: Handled by parent ScrollReveal (Framer whileInView).
 * Images: fade from 0→1 on load via onLoad callback, works with loading=lazy.
 * Press:  whileTap scale for mobile tap feedback.
 */

import { motion } from 'framer-motion'
import { capitalise } from '@utils/helpers'

const WorkCard = ({ project, onOpen }) => {
  const hasBefore = project.ctrBefore && project.ctrBefore !== project.ctrAfter

  return (
    <motion.article
      className="work-card"
      onClick={() => onOpen(project)}
      onKeyDown={e => e.key === 'Enter' && onOpen(project)}
      tabIndex={0}
      role="button"
      aria-label={`Open ${project.title}`}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.12 }}
      style={{
        borderRadius:  '14px',
        overflow:      'hidden',
        cursor:        'pointer',
        position:      'relative',
        background:    '#0d1424',
        border:        '1px solid rgba(255,255,255,0.07)',
        transform:     'translateY(0) translateZ(0)',
        willChange:    'transform',
        outline:       'none',
        display:       'block',
        width:         '100%',
      }}
    >
      {/* ── Thumbnail ──────────────────────────────────────────────────── */}
      <div
        style={{
          aspectRatio: '16/9',
          position:    'relative',
          overflow:    'hidden',
          background:  'linear-gradient(135deg, #18223F, #0A0F1E)',
        }}
      >
        {project.isNew && (
          <span className="work-card-new-badge" aria-label="Newly added">✦ New</span>
        )}

        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="work-card-img"
            onLoad={e => {
              /* Fade in when loaded — works from cache too */
              e.currentTarget.style.opacity = '1'
            }}
            style={{
              width:      '100%',
              height:     '100%',
              objectFit:  'cover',
              display:    'block',
              opacity:    0,           /* starts hidden, onLoad reveals it */
              transition: 'opacity 0.45s ease, transform 0.55s cubic-bezier(0.22,1,0.36,1)',
              transform:  'scale(1) translateZ(0)',
              willChange: 'transform',
            }}
          />
        )}

        {/* Hover overlay */}
        <div className="work-card-overlay">
          {/* CTR */}
          <div className="work-card-ctr">
            {hasBefore && (
              <>
                <span style={{
                  fontFamily:     '"Space Mono", monospace',
                  fontSize:       '13px',
                  color:          '#1FD1B5',
                  textDecoration: 'line-through',
                  opacity:        0.8,
                }}>
                  {project.ctrBefore}
                </span>
                <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: '12px' }}>→</span>
              </>
            )}
            <span style={{
              fontFamily: '"Syne", sans-serif',
              fontSize:   '28px',
              fontWeight: 800,
              color:      '#F5C20A',
              lineHeight: 1,
            }}>
              {project.ctrAfter}
            </span>
          </div>

          <span style={{
            fontFamily:    '"Space Mono", monospace',
            fontSize:      '9px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color:         'rgba(255,255,255,0.4)',
          }}>
            Click-through rate
          </span>

          {/* View pill */}
          <span className="work-card-pill">View project ↗</span>
        </div>

        {/* Bottom amber glow */}
        <div className="work-card-glow" />
      </div>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <div
        className="work-card-footer"
        style={{
          padding:        '13px 15px',
          borderTop:      '1px solid rgba(255,255,255,0.06)',
          display:        'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          gap:            '8px',
          background:     '#0d1424',
          transition:     'background 0.25s ease',
        }}
      >
        <span style={{
          fontFamily:   '"Syne", sans-serif',
          fontWeight:   700,
          fontSize:     '14px',
          lineHeight:   1.2,
          flex:         1,
          minWidth:     0,
          overflow:     'hidden',
          textOverflow: 'ellipsis',
          whiteSpace:   'nowrap',
          color:        '#F6F4EE',
        }}>
          {project.title}
        </span>
        <span
          className="work-card-cat"
          style={{
            fontFamily:    '"Space Mono", monospace',
            fontSize:      '9.5px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color:         'rgba(255,255,255,0.3)',
            whiteSpace:    'nowrap',
            flexShrink:    0,
            transition:    'color 0.2s ease',
          }}
        >
          {capitalise(project.category)}
        </span>
      </div>
    </motion.article>
  )
}

export default WorkCard
