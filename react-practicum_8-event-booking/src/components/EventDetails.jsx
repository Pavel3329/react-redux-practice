function EventDetails({ title, date, location }) {
  return (
    <section className="event-details">
      <span className="event-badge">LIVE EVENT</span>

      <h1>{title}</h1>

      <p className="event-info">📅 {date}</p>
      <p className="event-info">📍 {location}</p>
    </section>
  );
}

export default EventDetails;

// Отображение информации о событии, своего состояния нет.
