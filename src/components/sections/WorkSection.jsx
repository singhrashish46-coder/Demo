/**
 * WorkSection
 *
 * Top-level tabs: All | Thumbnails | Video | Decks
 *
 * ALL tab:
 *   - Shows all channels as rows (2 preview thumbs + brief).
 *   - Also shows Video / Deck cards if they exist.
 *   - Click a channel row → drilled-in grid of ALL that channel's images (no brief).
 *
 * THUMBNAILS tab:
 *   - 10 category sub-pills (All + 9 visual-style categories).
 *   - Default (All) → flat grid of every thumbnail.
 *   - Click a category pill → flat grid of thumbnails in that category only.
 *   - NO channel rows, NO brief, NO drill-in — only image grids.
 *
 * VIDEO / DECKS:
 *   - Coming-soon placeholder until items exist.
 */

import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence }          from 'framer-motion'
import ThumbnailCard                        from '@components/work/ThumbnailCard'
import ThumbnailLightbox                    from '@components/work/ThumbnailLightbox'
import ChannelRow                           from '@components/work/ChannelRow'
import ProjectDrawer                        from '@components/work/ProjectDrawer'
import ALL_THUMBNAILS                       from '@data/thumbnails'
import CHANNELS                             from '@data/channels'
import VIDEOS                               from '@data/videos'
import DECKS                                from '@data/decks'
import { FILTER_CATEGORIES, THUMBNAIL_CATEGORIES } from '@constants'
import { useAppContext }                     from '@contexts/AppContext'

/* ── Pill component ─────────────────────────────────────────────────── */
const Pill = ({ label, active, onClick, small }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.92 }}
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
    style={{
      padding:       small ? '5px 14px' : '7px 18px',
      borderRadius:  '999px',
      flexShrink:    0,
      border:        active ? 'none' : '1px solid rgba(255,255,255,0.14)',
      background:    active ? '#FFD400' : 'rgba(255,255,255,0.05)',
      color:         active ? '#000' : 'rgba(255,255,255,0.7)',
      fontFamily:    '"Inter",sans-serif',
      fontWeight:    active ? 700 : 500,
      fontSize:      small ? '12px' : '13px',
      letterSpacing: '-0.01em',
      cursor:        'pointer',
      boxShadow:     active ? '0 0 18px rgba(255,212,0,0.28)' : 'none',
      transition:    'background .18s, color .18s, box-shadow .18s, border-color .18s',
      whiteSpace:    'nowrap',
      WebkitTapHighlightColor: 'transparent',
    }}
    onMouseEnter={e => {
      if (!active) {
        e.currentTarget.style.background = 'rgba(255,255,255,0.10)'
        e.currentTarget.style.color = '#fff'
      }
    }}
    onMouseLeave={e => {
      if (!active) {
        e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
        e.currentTarget.style.color = 'rgba(255,255,255,0.7)'
      }
    }}
  >
    {label}
  </motion.button>
)

/* ── Coming-soon placeholder ────────────────────────────────────────── */
const ComingSoon = ({ label }) => (
  <div style={{
    textAlign: 'center', padding: 'clamp(56px,8vw,88px) 20px',
    border: '1px dashed rgba(255,255,255,0.12)', borderRadius: '16px',
    background: 'rgba(255,255,255,0.02)',
  }}>
    <p style={{
      fontFamily: '"Space Mono",monospace', fontSize: '12px', letterSpacing: '0.1em',
      textTransform: 'uppercase', color: 'rgba(255,255,255,0.32)', margin: '0 0 6px',
    }}>
      {label} — Coming soon
    </p>
    <p style={{
      fontFamily: '"Inter",sans-serif', fontSize: '13.5px', color: 'rgba(255,255,255,0.22)',
      margin: 0,
    }}>
      This section is ready — items will show up here once added.
    </p>
  </div>
)

/* ── WorkSection ────────────────────────────────────────────────────── */
export default function WorkSection() {
  const [mainTab,      setMainTab     ] = useState('all')
  const [openChannel,  setOpenChannel ] = useState(null)   // for ALL tab drill-in
  const [thumbCat,     setThumbCat    ] = useState('all')  // for THUMBNAILS tab sub-pill
  const [lbState,      setLbState     ] = useState(null)
  const { drawerProject, closeDrawer  } = useAppContext()

  const channelsWithData = useMemo(
    () => CHANNELS.filter(ch => ch.images.length > 0),
    []
  )

  const handleMainTab = useCallback(id => {
    setMainTab(id)
    setOpenChannel(null)
    setThumbCat('all')
  }, [])

  /* Drilled-in channel (ALL tab only) */
  const openCh = useMemo(
    () => (openChannel ? channelsWithData.find(ch => ch.id === openChannel) ?? null : null),
    [openChannel, channelsWithData]
  )

  const channelThumbs = useMemo(
    () => (openCh ? ALL_THUMBNAILS.filter(t => t.categoryId === openCh.id) : []),
    [openCh]
  )

  /* Thumbnails filtered by selected portfolio category (THUMBNAILS tab) */
  const filteredThumbs = useMemo(() => {
    if (thumbCat === 'all') return ALL_THUMBNAILS
    // Each thumbnail inherits portfolioCategory from its channel via channels.js
    return ALL_THUMBNAILS.filter(t => t.portfolioCategory === thumbCat)
  }, [thumbCat])

  return (
    <section id="work" style={{
      position: 'relative', overflow: 'hidden',
      padding: 'clamp(60px,9vw,104px) 0 clamp(64px,9vw,108px)',
      background: 'linear-gradient(135deg,#0a0e18 0%,#0c1120 55%,#0a1520 100%)',
    }}>

      {/* Ambient glow */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-20%', right: '-15%',
        width: '65vw', height: '65vw', pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center,rgba(15,120,100,0.18) 0%,rgba(10,80,80,0.1) 35%,transparent 70%)',
        borderRadius: '50%', filter: 'blur(60px)', transform: 'translateZ(0)',
      }} />

      <div style={{ maxWidth: 'var(--maxw)', margin: '0 auto', padding: '0 clamp(16px,4vw,32px)', position: 'relative', zIndex: 1 }}>

        {/* ── Header ──────────────────────────────────────────────── */}
        <motion.div
          className="work-header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65, ease: [0.22,1,0.36,1] }}
        >
          <h2 className="font-display work-heading">Our Work</h2>
          <p className="work-subtitle" style={{ fontFamily: '"Inter",sans-serif', lineHeight: 1.65, color: 'rgba(245,245,247,0.52)', margin: 0 }}>
            {ALL_THUMBNAILS.length} thumbnails across {channelsWithData.length} channels — browse by style or explore every channel.
          </p>
        </motion.div>

        {/* ── Top-level tabs ──────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.05, ease: [0.22,1,0.36,1] }}
          className="filter-row"
          style={{ marginBottom: 'clamp(18px,3vw,28px)' }}
        >
          {FILTER_CATEGORIES.map(cat => (
            <Pill
              key={cat.id}
              label={cat.label}
              active={mainTab === cat.id}
              onClick={() => handleMainTab(cat.id)}
            />
          ))}
        </motion.div>

        {/* ══════════════════════════════════════════════════════════
            ALL TAB — channel rows + drill-in
        ══════════════════════════════════════════════════════════ */}
        {mainTab === 'all' && (
          <AnimatePresence mode="wait">

            {/* Rows view */}
            {!openCh ? (
              <motion.div
                key="all-rows"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                {channelsWithData.length > 0 ? (
                  <div className="ch-rows">
                    {channelsWithData.map((ch, i) => (
                      <ChannelRow
                        key={ch.id}
                        channel={ch}
                        onOpen={setOpenChannel}
                        revealDelay={Math.min(i, 4) * 0.05}
                      />
                    ))}
                  </div>
                ) : (
                  <p style={{
                    textAlign: 'center', padding: 'clamp(40px,6vw,64px) 0',
                    color: 'rgba(255,255,255,0.3)', fontFamily: '"Space Mono",monospace',
                    fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase',
                  }}>
                    No thumbnails yet
                  </p>
                )}

                {/* Videos in ALL tab */}
                {VIDEOS.length > 0 && (
                  <div style={{ marginTop: 'clamp(32px,5vw,56px)' }}>
                    <h3 style={{
                      fontFamily: '"Syne",sans-serif', fontWeight: 700,
                      fontSize: 'clamp(16px,2vw,20px)', color: 'rgba(255,255,255,0.6)',
                      letterSpacing: '-0.02em', marginBottom: '16px',
                    }}>Videos</h3>
                    <div className="tc-grid">
                      {VIDEOS.map((v, i) => (
                        <div key={v.id} style={{
                          background: 'rgba(255,255,255,0.04)', borderRadius: '10px',
                          overflow: 'hidden', aspectRatio: '16/9',
                        }}>
                          {v.thumbnail && <img src={v.thumbnail} alt={v.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Decks in ALL tab */}
                {DECKS.length > 0 && (
                  <div style={{ marginTop: 'clamp(32px,5vw,56px)' }}>
                    <h3 style={{
                      fontFamily: '"Syne",sans-serif', fontWeight: 700,
                      fontSize: 'clamp(16px,2vw,20px)', color: 'rgba(255,255,255,0.6)',
                      letterSpacing: '-0.02em', marginBottom: '16px',
                    }}>Decks</h3>
                    <div className="tc-grid">
                      {DECKS.map((d, i) => (
                        <div key={d.id} style={{
                          background: 'rgba(255,255,255,0.04)', borderRadius: '10px',
                          overflow: 'hidden', aspectRatio: '16/9',
                        }}>
                          {d.thumbnail && <img src={d.thumbnail} alt={d.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ) : (

              /* Drilled-in channel view — images only, no brief */
              <motion.div
                key={`channel-${openCh.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }}
              >
                <div className="ch-detail-head">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button className="ch-back" onClick={() => setOpenChannel(null)}>
                      <span aria-hidden="true">←</span> All work
                    </button>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <h3 style={{
                        fontFamily: '"Syne",sans-serif', fontWeight: 800,
                        fontSize: 'clamp(22px,3.5vw,42px)', letterSpacing: '-0.03em',
                        lineHeight: 0.95, color: '#fff', margin: 0,
                      }}>
                        {openCh.name}
                      </h3>
                      <span style={{
                        fontFamily: '"Space Mono",monospace', fontSize: '10.5px',
                        letterSpacing: '0.06em', color: 'rgba(255,255,255,0.28)',
                        textTransform: 'uppercase',
                      }}>
                        {channelThumbs.length} thumbnail{channelThumbs.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="tc-grid">
                  {channelThumbs.map((thumb, i) => (
                    <ThumbnailCard
                      key={thumb.id}
                      thumb={thumb}
                      revealDelay={Math.min(i % 3, 2) * 0.06}
                      onClick={() => setLbState({ thumbnails: channelThumbs, index: i })}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )}

        {/* ══════════════════════════════════════════════════════════
            THUMBNAILS TAB — 10 category pills + flat image grid
        ══════════════════════════════════════════════════════════ */}
        {mainTab === 'thumbnails' && (
          <AnimatePresence mode="wait">
            <motion.div
              key="thumbnails-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* Category sub-pills */}
              <div
                className="filter-row"
                style={{ marginBottom: 'clamp(24px,3.5vw,36px)', flexWrap: 'wrap' }}
              >
                {THUMBNAIL_CATEGORIES.map(cat => (
                  <Pill
                    key={cat.id}
                    label={cat.label}
                    active={thumbCat === cat.id}
                    onClick={() => setThumbCat(cat.id)}
                    small
                  />
                ))}
              </div>

              {/* Flat image grid — NO brief, NO rows, NO drill-in */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={thumbCat}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {filteredThumbs.length > 0 ? (
                    <div className="tc-grid">
                      {filteredThumbs.map((thumb, i) => (
                        <ThumbnailCard
                          key={thumb.id}
                          thumb={thumb}
                          revealDelay={Math.min(i % 4, 3) * 0.04}
                          onClick={() => setLbState({ thumbnails: filteredThumbs, index: i })}
                        />
                      ))}
                    </div>
                  ) : (
                    <div style={{
                      textAlign: 'center', padding: 'clamp(56px,8vw,88px) 20px',
                      border: '1px dashed rgba(255,255,255,0.12)', borderRadius: '16px',
                      background: 'rgba(255,255,255,0.02)',
                    }}>
                      <p style={{
                        fontFamily: '"Space Mono",monospace', fontSize: '12px',
                        letterSpacing: '0.1em', textTransform: 'uppercase',
                        color: 'rgba(255,255,255,0.32)', margin: 0,
                      }}>
                        No thumbnails in this category yet
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </AnimatePresence>
        )}

        {mainTab === 'video' && <ComingSoon label="Video" />}
        {mainTab === 'decks' && <ComingSoon label="Decks" />}

      </div>

      <ThumbnailLightbox
        thumbnails={lbState?.thumbnails ?? []}
        startIndex={lbState?.index ?? 0}
        isOpen={Boolean(lbState)}
        onClose={() => setLbState(null)}
      />
      <ProjectDrawer project={drawerProject} onClose={closeDrawer} />
    </section>
  )
}
