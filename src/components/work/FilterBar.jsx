/**
 * FilterBar — Category filter tabs + thumbnail subcategory pills
 */

import { FILTER_CATEGORIES, THUMBNAIL_SUBCATEGORIES } from '@constants'

const FilterBar = ({ active, subActive, onChange, onSubChange }) => {
  const showSubs = active === 'thumbnails'

  return (
    <div className="mb-9">
      {/* ── Main category row ── */}
      <div className="flex gap-[10px] flex-wrap">
        {FILTER_CATEGORIES.map(cat => {
          const isActive = active === cat.id
          return (
            <button
              key={cat.id}
              className="filter-btn font-mono text-[13px] tracking-[0.04em] px-4 py-[9px] rounded-pill border transition-all duration-[180ms]"
              style={{
                background:  isActive ? '#F5C20A' : 'transparent',
                color:       isActive ? '#1A1500' : '#8E93A8',
                borderColor: isActive ? '#F5C20A' : 'rgba(246,244,238,0.10)',
              }}
              onClick={() => onChange(cat.id)}
              aria-pressed={isActive}
            >
              {cat.label}
            </button>
          )
        })}
      </div>

      {/* ── Thumbnail sub-category row (slides in when thumbnails active) ── */}
      {showSubs && (
        <div
          className="flex gap-[8px] flex-wrap mt-4 pt-4"
          style={{ borderTop: '1px solid rgba(246,244,238,0.08)' }}
        >
          <span
            className="font-mono text-[10px] tracking-[0.12em] uppercase self-center mr-1"
            style={{ color: '#5b6488' }}
          >
            Type →
          </span>
          {THUMBNAIL_SUBCATEGORIES.map(sub => {
            const isActive = subActive === sub.id
            return (
              <button
                key={sub.id}
                className="font-mono text-[11px] tracking-[0.04em] px-3 py-[6px] rounded-pill border transition-all duration-[180ms]"
                style={{
                  background:  isActive ? 'rgba(31,209,181,0.15)' : 'transparent',
                  color:       isActive ? '#1FD1B5' : '#8E93A8',
                  borderColor: isActive ? '#1FD1B5' : 'rgba(246,244,238,0.08)',
                }}
                onClick={() => onSubChange(sub.id)}
                aria-pressed={isActive}
              >
                {sub.label}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default FilterBar
