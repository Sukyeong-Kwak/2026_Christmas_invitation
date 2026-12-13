import { event, schedule } from '../data/event'

export default function Schedule() {
  return (
    <section className="schedule" id="schedule">
      <div className="section-head">
        <h2 className="section-head__title">당일 순서</h2>
        <p className="section-head__sub">저녁 식사부터 성탄 공연까지, 함께해 주세요</p>
      </div>

      <ol className="schedule__list">
        {schedule.map((item) => (
          <li className="sch" key={item.id}>
            <span className="sch__time">
              {item.time}
              {item.until && <span className="sch__until">{item.until}</span>}
            </span>
            <span className="sch__line" aria-hidden="true" />
            <div className="sch__body">
              <h3 className="sch__title">
                {item.title}
                {item.badge && <span className="sch__badge">{item.badge}</span>}
              </h3>
              <p className="sch__place">{item.place}</p>
              {item.desc && <p className="sch__desc">{item.desc}</p>}
            </div>
          </li>
        ))}
      </ol>

      <p className="schedule__caption">{event.scheduleNote}</p>
    </section>
  )
}
