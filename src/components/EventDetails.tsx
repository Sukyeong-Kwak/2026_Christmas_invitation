import { event } from '../data/event'

export default function EventDetails() {
  return (
    <section className="details">
      <div className="theme">
        <p className="theme__kicker">{event.eventNameEn}</p>
        <h1 className="theme__title">{event.title}</h1>
        <p className="theme__sub">{event.subtitle}</p>
        <span className="theme__rule" aria-hidden="true" />
        <p className="theme__greeting">{event.greeting}</p>
      </div>
    </section>
  )
}
