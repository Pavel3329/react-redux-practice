import { useState } from "react";
import EventDetails from "./EventDetails";
import SeatSelector from "./SeatSelector";

// Данные о мероприятии
const event = {
  title: "Concert of the Year",
  date: "2023-12-01",
  location: "City Arena",
};

// Список доступных мест
const seats = [
  { id: 1, label: "1A" },
  { id: 2, label: "1B" },
  { id: 3, label: "1C" },
  { id: 4, label: "1D" },
  { id: 5, label: "1E" },
  { id: 6, label: "1F" },
  { id: 7, label: "1G" },
];

function EventBooking() {
  const [selectedSeats, setSelectedSeats] = useState([]);

  // Добавление или удаление выбранного места, (обработчик)
  function toggleSeat(seatId) {
    setSelectedSeats((prevSeats) => {
      if (prevSeats.includes(seatId)) {
        return prevSeats.filter((id) => id !== seatId);
      }

      //   новое состояние зависит от предыдущего
      return [...prevSeats, seatId];
    });
  }

  return (
    <main className="booking-card">
      <EventDetails
        title={event.title}
        date={event.date}
        location={event.location}
      />

      {/* связываем родитель и дочерний компонент и передаём три props */}
      <SeatSelector
        seats={seats}
        selectedSeats={selectedSeats}
        // ссылка на функцию
        onSeatClick={toggleSeat}
      />
    </main>
  );
}

export default EventBooking;

// Данные события и управление выбором мест, -Состояние: -selectedSeats
// отвечает за бизнес-логику бронирования

// EventDetails и SeatSelector -соседние компоненты. Они не должны напрямую управлять состоянием друг друга.
// Их объединяет родитель EventBooking
