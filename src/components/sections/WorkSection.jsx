/**
 * WorkSection — mobile-fixed + medium animations
 *
 * MOBILE FIXES:
 *  - "Selected work" uses work-header / work-heading CSS classes
 *    that stack vertically on mobile (<640px) and reduce font size
 *  - Filter rows use .filter-row class = horizontally scrollable on
 *    mobile so pills never wrap to a second line or overflow
 *
 * ANIMATIONS:
 *  - Header: slide-up fade on scroll reveal
 *  - Filter pills: scale-in stagger when main filter changes
 *  - Grid: stagger whileInView (3 per row stagger)
 *  - Card hover: lift + glow (CSS)
 */

import { useState, useMemo, useCallback } from 'react'
import { motion, AnimatePresence }         from 'framer-motion'
import ThumbnailCard                       from '@components/work/ThumbnailCard'
import ThumbnailLightbox                   from '@components/work/ThumbnailLightbox'
import ProjectDrawer                       from '@components/work/ProjectDrawer'
import ALL_THUMBNAILS                      from '@data/thumbnails'
import { CHANNEL_TYPES }                   from '@data/channels'
import { useAppContext }                   from '@contexts/AppContext'

const MAIN_FILTERS = [
  { id:'all',        label:'All'        },
  { id:'thumbnails', label:'Thumbnails' },
  { id:'branding',   label:'Branding'   },
  { id:'video',      label:'Video'      },
  { id:'decks',      label:'Decks'      },
]

/* ── Pills ──────────────────────────────────────────────────────────── */
const MainPill = ({ label, active, onClick }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.93 }}
    initial={{ opacity: 0, scale: 0.88 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.28, ease: [0.22,1,0.36,1] }}
    className="filter-btn"
    aria-pressed={active}
    style={{
      padding:'9px 22px', borderRadius:'999px', flexShrink:0,
      border: active ? 'none' : '1px solid rgba(255,255,255,0.16)',
      background: active ? '#FFD400' : 'rgba(255,255,255,0.06)',
      color: active ? '#000' : 'rgba(255,255,255,0.65)',
      fontFamily:'"Inter",sans-serif', fontWeight: active ? 700 : 500,
      fontSize:'14px', letterSpacing:'-0.01em', cursor:'pointer',
      boxShadow: active ? '0 0 20px rgba(255,212,0,0.28)' : 'none',
      transition:'background .2s, color .2s, box-shadow .2s',
      whiteSpace:'nowrap', WebkitTapHighlightColor:'transparent',
    }}
    onMouseEnter={e => { if (!active) { e.currentTarget.style.background='rgba(255,255,255,0.11)'; e.currentTarget.style.color='#fff' } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.color='rgba(255,255,255,0.65)' } }}
  >
    {label}
  </motion.button>
)

const SubPill = ({ label, active, onClick, hasData }) => (
  <motion.button
    onClick={onClick}
    whileTap={{ scale: 0.92 }}
    style={{
      padding:'6px 16px', borderRadius:'999px', flexShrink:0,
      border: active ? 'none' : '1px solid rgba(255,255,255,0.13)',
      background: active ? '#0FB890' : 'rgba(255,255,255,0.05)',
      color: active ? '#fff' : (hasData ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.25)'),
      fontFamily:'"Inter",sans-serif', fontWeight: active ? 600 : 400,
      fontSize:'12.5px', letterSpacing:'-0.005em', cursor:'pointer',
      transition:'all .18s ease', whiteSpace:'nowrap',
      WebkitTapHighlightColor:'transparent',
    }}
    onMouseEnter={e => { if (!active && hasData) { e.currentTarget.style.background='rgba(255,255,255,0.09)'; e.currentTarget.style.color='#fff' } }}
    onMouseLeave={e => { if (!active) { e.currentTarget.style.background='rgba(255,255,255,0.05)'; e.currentTarget.style.color=hasData?'rgba(255,255,255,0.6)':'rgba(255,255,255,0.25)' } }}
  >
    {label}
  </motion.button>
)

/* ── Section ────────────────────────────────────────────────────────── */
export default function WorkSection() {
  const [mainFilter, setMainFilter] = useState('all')
  const [subFilter,  setSubFilter ] = useState('all')
  const [lbState,    setLbState   ] = useState(null)
  const { drawerProject, closeDrawer } = useAppContext()

  const typesWithData = useMemo(() => new Set(ALL_THUMBNAILS.map(t => t.type)), [])
  const showThumbs    = mainFilter === 'all' || mainFilter === 'thumbnails'

  const handleMain = useCallback(id => {
    if (id === 'branding') { document.getElementById('branding')?.scrollIntoView({ behavior:'smooth' }); return }
    setMainFilter(id); setSubFilter('all')
  }, [])

  const filtered = useMemo(() =>
    subFilter === 'all' ? ALL_THUMBNAILS : ALL_THUMBNAILS.filter(t => t.type === subFilter),
    [subFilter]
  )

  return (
    <section id="work" style={{ position:'relative', overflow:'hidden', padding:'clamp(60px,9vw,104px) 0 clamp(64px,9vw,108px)', background:'linear-gradient(135deg,#0a0e18 0%,#0c1120 55%,#0a1520 100%)' }}>

      {/* Teal ambient glow */}
      <div aria-hidden="true" style={{ position:'absolute', top:'-20%', right:'-15%', width:'65vw', height:'65vw', pointerEvents:'none', background:'radial-gradient(ellipse at center,rgba(15,120,100,0.18) 0%,rgba(10,80,80,0.1) 35%,transparent 70%)', borderRadius:'50%', filter:'blur(60px)', transform:'translateZ(0)' }} />

      <div style={{ maxWidth:'var(--maxw)', margin:'0 auto', padding:'0 clamp(16px,4vw,32px)', position:'relative', zIndex:1 }}>

        {/* ── Header ──────────────────────────────────────────────── */}
        <motion.div
          className="work-header"
          initial={{ opacity:0, y:32 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true, margin:'-60px' }}
          transition={{ duration:0.65, ease:[0.22,1,0.36,1] }}
        >
          <h2 className="font-display work-heading">
            Selected work
          </h2>
          <p className="work-subtitle" style={{ fontFamily:'"Inter",sans-serif', lineHeight:1.65, color:'rgba(245,245,247,0.52)', margin:0 }}>
            {ALL_THUMBNAILS.length} thumbnails across&nbsp;
            {[...new Set(ALL_THUMBNAILS.map(t => t.categoryId))].length} channels.
            Click any to browse.
          </p>
        </motion.div>

        {/* ── Main filters — horizontal scroll on mobile ──────────── */}
        <motion.div
          className="filter-row"
          initial={{ opacity:0, y:14 }}
          whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }}
          transition={{ duration:0.45, delay:0.1, ease:[0.22,1,0.36,1] }}
          style={{ marginBottom:'clamp(12px,2vw,20px)' }}
        >
          {MAIN_FILTERS.map((f, i) => (
            <MainPill key={f.id} label={f.label}
              active={f.id !== 'branding' && mainFilter === f.id}
              onClick={() => handleMain(f.id)}
            />
          ))}
        </motion.div>

        {/* ── Sub-filter TYPE row — horizontal scroll on mobile ──── */}
        <AnimatePresence>
          {showThumbs && (
            <motion.div key="sub"
              initial={{ opacity:0, height:0, marginBottom:0 }}
              animate={{ opacity:1, height:'auto', marginBottom:'clamp(24px,3.5vw,40px)' }}
              exit={{ opacity:0, height:0, marginBottom:0 }}
              transition={{ duration:0.3, ease:[0.22,1,0.36,1] }}
              style={{ overflow:'hidden' }}
            >
              <div className="filter-row filter-row-sub">
                {/* TYPE label */}
                <span style={{ fontFamily:'"Space Mono",monospace', fontSize:'10px', letterSpacing:'0.12em', textTransform:'uppercase', color:'rgba(255,255,255,0.3)', display:'flex', alignItems:'center', gap:'5px', flexShrink:0, marginRight:'2px' }}>
                  TYPE
                  <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                    <path d="M2 7h10M7 3l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {CHANNEL_TYPES.map(t => (
                  <SubPill key={t.id} label={t.label}
                    active={subFilter === t.id}
                    hasData={t.id==='all' || typesWithData.has(t.id)}
                    onClick={() => setSubFilter(t.id)}
                  />
                ))}
                <span style={{ fontFamily:'"Space Mono",monospace', fontSize:'10px', color:'rgba(255,255,255,0.22)', whiteSpace:'nowrap', letterSpacing:'0.06em', marginLeft:'auto', flexShrink:0 }}>
                  {filtered.length} cards
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Grid ────────────────────────────────────────────────── */}
        <AnimatePresence mode="wait">
          {showThumbs ? (
            <motion.div key="grid"
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              transition={{ duration:.25 }}
            >
              {filtered.length > 0 ? (
                <div className="tc-grid">
                  {filtered.map((thumb, i) => (
                    <ThumbnailCard
                      key={thumb.id} thumb={thumb}
                      revealDelay={Math.min(i % 3, 2) * 0.06}
                      onClick={() => setLbState({ thumbnails: filtered, index: i })}
                    />
                  ))}
                </div>
              ) : (
                <p style={{ textAlign:'center', padding:'clamp(40px,6vw,64px) 0', color:'rgba(255,255,255,0.3)', fontFamily:'"Space Mono",monospace', fontSize:'12px', letterSpacing:'0.1em', textTransform:'uppercase' }}>
                  No {subFilter} thumbnails yet
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div key={mainFilter}
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              style={{ textAlign:'center', padding:'clamp(48px,8vw,80px) 20px', borderRadius:'16px', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.07)' }}
            >
              <p style={{ fontFamily:'"Space Mono",monospace', fontSize:'10px', letterSpacing:'0.14em', textTransform:'uppercase', color:'rgba(255,255,255,0.22)', marginBottom:'10px' }}>Coming soon</p>
              <p style={{ fontFamily:'"Syne",sans-serif', fontWeight:800, fontSize:'clamp(20px,3vw,30px)', letterSpacing:'-0.03em', color:'rgba(255,255,255,0.42)' }}>
                {mainFilter.charAt(0).toUpperCase()+mainFilter.slice(1)} work
              </p>
            </motion.div>
          )}
        </AnimatePresence>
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
