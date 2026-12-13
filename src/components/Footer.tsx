import { event } from '../data/event'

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
    </footer>
  )
}
