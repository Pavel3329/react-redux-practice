function SeatSelector({ seats, selectedSeats, onSeatClick }) {
  return (
    <section className="seat-selector">
      <h2>Choose your seats</h2>

      <div className="seats-grid">
        {seats.map((seat) => (
          <button
            key={seat.id}
            type="button"
            className={`seat ${
              selectedSeats.includes(seat.id) ? "selected" : ""
            }`}
            onClick={() => onSeatClick(seat.id)}
            aria-pressed={selectedSeats.includes(seat.id)}
          >
            {seat.label}
          </button>
        ))}
      </div>

      <div className="selected-info">
        <span>SELECTED SEATS</span>
        <p>{selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}</p>
      </div>
    </section>
  );
}

export default SeatSelector;

// Отображение кнопок и передача нажатий, -своего состояния нет.
// Отвечает за взаимодействие с пользователем.
