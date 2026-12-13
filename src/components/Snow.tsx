import type { CSSProperties } from 'react'

/**
 * 카드 뒤로 천천히 내리는 눈.
 * 글씨·버튼보다 아래(z-index: -1)에 깔리고 터치를 막지 않는다.
 * x: 가로 위치(%), y: 동작 줄이기 모드에서 멈춰 있을 세로 위치(%),
 * s: 크기(px), d: 떨어지는 시간(s), delay: 시작 시점(s, 음수면 이미 떨어지는 중),
 * o: 불투명도, flake: 육각 눈송이 모양 여부
 */
const FLAKES = [
  { x: 6, y: 12, s: 7, d: 17, delay: -2, o: 0.75 },
  { x: 15, y: 58, s: 11, d: 21, delay: -11, o: 0.6, flake: true },
  { x: 24, y: 30, s: 5, d: 14, delay: -6, o: 0.8 },
  { x: 33, y: 82, s: 7, d: 19, delay: -15, o: 0.65 },
  { x: 42, y: 8, s: 6, d: 16, delay: -9, o: 0.7 },
  { x: 51, y: 46, s: 12, d: 23, delay: -4, o: 0.55, flake: true },
  { x: 60, y: 70, s: 5, d: 15, delay: -13, o: 0.8 },
  { x: 68, y: 22, s: 8, d: 20, delay: -1, o: 0.6 },
  { x: 76, y: 90, s: 5, d: 17, delay: -8, o: 0.75 },
  { x: 84, y: 38, s: 10, d: 22, delay: -17, o: 0.6, flake: true },
  { x: 91, y: 64, s: 6, d: 18, delay: -5, o: 0.7 },
  { x: 97, y: 16, s: 5, d: 15, delay: -12, o: 0.8 },
  { x: 38, y: 54, s: 5, d: 18, delay: -19, o: 0.7 },
  { x: 72, y: 4, s: 9, d: 24, delay: -10, o: 0.5, flake: true },
]

function FlakeShape() {
  return (
    <svg viewBox="0 0 24 24" width="100%" height="100%">
      <g stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" />
        <path d="M9.5 3.8L12 6l2.5-2.2M9.5 20.2L12 18l2.5 2.2" />
      </g>
    </svg>
  )
}

export default function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className={f.flake ? 'snow__item snow__item--flake' : 'snow__item'}
          style={
            {
              '--x': `${f.x}%`,
              '--y': `${f.y}%`,
              '--s': `${f.s}px`,
              '--d': `${f.d}s`,
              '--delay': `${f.delay}s`,
              '--o': f.o,
            } as CSSProperties
          }
        >
          <span className="snow__sway">{f.flake ? <FlakeShape /> : null}</span>
        </span>
      ))}
    </div>
  )
}
