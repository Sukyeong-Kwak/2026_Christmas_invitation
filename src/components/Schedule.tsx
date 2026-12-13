import { event, schedule } from '../data/event'

// 장소 앞 위치 핀 아이콘
function Pin() {
  return (
    <svg className="sblock__pin" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 21s-6.5-6.1-6.5-11.2A6.5 6.5 0 0 1 12 3.3a6.5 6.5 0 0 1 6.5 6.5C18.5 14.9 12 21 12 21z"
        fill="currentColor"
      />
      <circle cx="12" cy="9.8" r="2.4" fill="#fff" />
    </svg>
  )
}

export default function Schedule() {
  return (
    <section className="schedule" id="schedule">
      <div className="section-head section-head--star">
        <h2 className="section-head__title">당일 순서</h2>
        <p className="section-head__sub">저녁 식사부터 성탄 공연까지, 함께해 주세요</p>
      </div>

      <ol className="schedule__list">
        {schedule.map((block) => (
          <li className="sblock" key={block.id}>
            <span className="sblock__time">
              {block.start}
              {block.end && <span className="sblock__end">{block.end}</span>}
            </span>
            <span className="sblock__line" aria-hidden="true" />

            <div className="sblock__body">
              <h3 className="sblock__title">{block.title}</h3>

              {block.place && (
                <p className="sblock__place">
                  <Pin />
                  {block.place}
                </p>
              )}

              {block.steps && (
                <ol className="sblock__steps">
                  {block.steps.map((step) => (
                    <li className="sstep" key={step.title}>
                      <span className="sstep__time">{step.time}</span>
                      <span className="sstep__what">
                        {step.title}
                        <span className="sstep__place">
                          <Pin />
                          {step.place}
                        </span>
                      </span>
                    </li>
                  ))}
                </ol>
              )}

              {block.desc && <p className="sblock__desc">{block.desc}</p>}
            </div>
          </li>
        ))}
      </ol>

      <p className="schedule__caption">{event.scheduleNote}</p>
    </section>
  )
}
