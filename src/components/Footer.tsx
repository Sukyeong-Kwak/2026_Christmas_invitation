import { event } from '../data/event'

/* 맨 아래 눈 덮인 언덕 — 트리 세 그루와 선물상자 하나 */
function SnowyVillage() {
  return (
    <svg className="footer__village" viewBox="0 0 400 110" aria-hidden="true" focusable="false">
      {/* 뒤 언덕 */}
      <path d="M0 74C70 52 150 56 210 66S330 52 400 58V110H0Z" fill="#e9eef8" />

      {/* 왼쪽 큰 트리 + 별 */}
      <g fill="#3a5590" stroke="#3a5590" strokeWidth="3" strokeLinejoin="round">
        <path d="M62 82H110L86 46Z" />
        <path d="M68 62H104L86 34Z" />
        <path d="M74 45H98L86 24Z" />
      </g>
      <path
        d="M86 13.5l2.1 4.3 4.7.7-3.4 3.3.8 4.7-4.2-2.2-4.2 2.2.8-4.7-3.4-3.3 4.7-.7Z"
        fill="#d9a43a"
        stroke="#d9a43a"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* 왼쪽 작은 트리 */}
      <g fill="#8fa2c9" stroke="#8fa2c9" strokeWidth="3" strokeLinejoin="round">
        <path d="M106 84H134L120 62Z" />
        <path d="M110 71H130L120 52Z" />
      </g>

      {/* 오른쪽 트리 */}
      <g fill="#6f84b3" stroke="#6f84b3" strokeWidth="3" strokeLinejoin="round">
        <path d="M312 80H348L330 52Z" />
        <path d="M317 65H343L330 42Z" />
        <path d="M321 52H339L330 34Z" />
      </g>

      {/* 앞 언덕 (흰 눈) */}
      <path d="M0 84C80 70 160 72 230 80S360 78 400 70V110H0Z" fill="#fbfcfe" />

      {/* 선물상자 */}
      <rect x="284" y="70" width="24" height="18" rx="2" fill="#c8323c" />
      <rect x="282" y="66" width="28" height="6" rx="1.5" fill="#a8262f" />
      <rect x="294" y="66" width="4" height="22" fill="#f4f6fb" />
      <g fill="none" stroke="#f4f6fb" strokeWidth="2.2">
        <ellipse cx="292.5" cy="62.5" rx="3.6" ry="2.6" transform="rotate(-20 292.5 62.5)" />
        <ellipse cx="299.5" cy="62.5" rx="3.6" ry="2.6" transform="rotate(20 299.5 62.5)" />
      </g>
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="footer">
      <span className="footer__rule" aria-hidden="true" />
      <p className="footer__msg">
        서로에게 선물이 되는 성탄 전야,
        <br />
        그 자리에 당신을 초대합니다.
      </p>
      <p className="footer__sign">{event.eventNameEn}</p>
      <p className="footer__host">{event.host}</p>
      <SnowyVillage />
    </footer>
  )
}
