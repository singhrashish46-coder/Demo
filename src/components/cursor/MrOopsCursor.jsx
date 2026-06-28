/**
 * MrOopsCursor — GPU-accelerated, zero-lag custom cursor
 *
 * Position: set directly via translate3d in useCursor (no RAF lag)
 * Offset:   -15px / -14px centers the arrow tip at the actual mouse point
 * Scale:    CSS `scale` property with its own transition — doesn't touch
 *           the transform that drives position, so grow is smooth and
 *           position is always 1:1
 */

import useCursor from '@hooks/useCursor'

const MrOopsCursor = () => {
  const { cursorRef, isGrowing } = useCursor()

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position:      'fixed',
        top:           '-14px',   // arrow SVG tip offset
        left:          '-5px',    // align tip with mouse point
        width:         30,
        height:        30,
        pointerEvents: 'none',
        zIndex:        99999,
        opacity:       0,         // revealed on first real mousemove
        willChange:    'transform',
        // Position and scale are SEPARATE CSS properties so they don't interfere
        scale:         isGrowing ? 1.4 : 1,
        transition:    'opacity 0.2s ease, scale 0.1s ease-out',
      }}
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 30 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 3 L5 24 L10.2 18.8 L13.6 26 L17 24.4 L13.6 17.4 L21 17.4 Z"
          fill="#F5C20A"
          stroke="#0C0C0D"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <circle cx="9.2"  cy="9.3"  r="1.05" fill="#0C0C0D" />
        <circle cx="13.1" cy="9.3"  r="1.05" fill="#0C0C0D" />
        <path
          d="M9 12.4 q2 1.7 4 0"
          stroke="#0C0C0D"
          strokeWidth="1.1"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  )
}

export default MrOopsCursor
