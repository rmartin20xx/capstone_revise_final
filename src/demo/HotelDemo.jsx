import React, { useState } from "react";
import "./hotel-demo.css";

const assets = `${process.env.PUBLIC_URL}/demo`;
const rooms = [
  { id: "king", name: "Deluxe King", rate: 2800, guests: 2, description: "A king bed and a quiet sitting area for a restorative stay." },
  { id: "family", name: "Family Room", rate: 3900, guests: 4, description: "Flexible sleeping space for families and small groups." },
  { id: "suite", name: "Haven Suite", rate: 5600, guests: 3, description: "A spacious suite with a separate area to relax after a day out." },
];
const peso = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP", maximumFractionDigits: 0 });
const day = 24 * 60 * 60 * 1000;

function dateInputValue(date) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function nextDay(date) {
  return new Date(Date.parse(date) + day).toISOString().slice(0, 10);
}

export default function HotelDemo() {
  const today = dateInputValue(new Date());
  const [roomId, setRoomId] = useState(rooms[0].id);
  const [arrival, setArrival] = useState(today);
  const [departure, setDeparture] = useState(() => nextDay(today));
  const [guests, setGuests] = useState(1);
  const [confirmation, setConfirmation] = useState(null);
  const room = rooms.find((item) => item.id === roomId);
  const nights = Math.max(0, (Date.parse(departure) - Date.parse(arrival)) / day) || 0;

  function chooseRoom(id) {
    setRoomId(id);
    setGuests((count) => Math.min(count, rooms.find((item) => item.id === id).guests));
    setConfirmation(null);
  }

  function updateArrival(value) {
    setArrival(value);
    if (value && departure <= value) {
      setDeparture(nextDay(value));
    }
  }

  function submit(event) {
    event.preventDefault();
    if (arrival < today || !nights || guests > room.guests) {
      return;
    }
    setConfirmation({ room: room.name, arrival, departure, guests, nights, total: nights * room.rate });
  }

  return (
    <div className="hotel-demo" id="home">
      <a className="hotel-skip" href="#rooms">Skip to rooms</a>
      <header className="hotel-header">
        <div className="hotel-wrap hotel-nav">
          <a className="hotel-wordmark" href="#home">Tawi-Tawi <span>Haven Hotel</span></a>
          <nav aria-label="Hotel navigation">
            <a href="#rooms">Rooms</a>
            <a href="#booking">Book a stay</a>
          </nav>
        </div>
      </header>
      <main>
        <section className="hotel-hero" style={{ backgroundImage: `linear-gradient(90deg, #0a211fee, #0a211f33), url("${assets}/coast.webp")` }}>
          <div className="hotel-wrap">
            <p className="hotel-kicker">Tawi-Tawi, Philippines</p>
            <h1>Stay at Tawi-Tawi Haven</h1>
            <p>Find your room, choose your dates, and preview the cost of your stay.</p>
            <a className="hotel-button" href="#rooms">Explore rooms</a>
          </div>
        </section>
        <section className="hotel-wrap hotel-section" id="rooms" aria-labelledby="rooms-title">
          <h2 id="rooms-title">Rooms &amp; suites</h2>
          <div className="hotel-rooms">
            {rooms.map((item) => (
              <article className="hotel-room" key={item.id}>
                <img src={`${assets}/${item.id}.webp`} alt={item.name} width="800" height="520" />
                <div className="hotel-room-body">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p className="hotel-room-rate"><strong>{peso.format(item.rate)}</strong> / night · Up to {item.guests} guests</p>
                  <a href="#booking" className="hotel-room-link" onClick={() => chooseRoom(item.id)}>Choose {item.name}</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="hotel-booking" id="booking" aria-labelledby="booking-title">
          <div className="hotel-wrap hotel-section hotel-booking-grid">
            <div>
              <h2 id="booking-title">Plan your stay</h2>
              <p>Portfolio demo with sample rates. Submitting the form shows a simulated confirmation.</p>
            </div>
            <form className="hotel-form" onSubmit={submit} onChange={() => setConfirmation(null)}>
              <div className="hotel-field"><label htmlFor="demo-room">Room</label><select id="demo-room" value={roomId} onChange={(event) => chooseRoom(event.target.value)}>
                {rooms.map((item) => <option value={item.id} key={item.id}>{item.name}</option>)}
              </select></div>
              <div className="hotel-field"><label htmlFor="demo-guests">Guests</label><select id="demo-guests" value={guests} onChange={(event) => setGuests(Number(event.target.value))}>
                {Array.from({ length: room.guests }, (_, index) => <option key={index + 1}>{index + 1}</option>)}
              </select></div>
              <div className="hotel-field"><label htmlFor="demo-arrival">Check-in</label><input id="demo-arrival" type="date" value={arrival} min={today} required onChange={(event) => updateArrival(event.target.value)} /></div>
              <div className="hotel-field"><label htmlFor="demo-departure">Check-out</label><input id="demo-departure" type="date" value={departure} min={nextDay(arrival || today)} required onChange={(event) => setDeparture(event.target.value)} /></div>
              <div className="hotel-total" aria-live="polite">
                <span>{nights} {nights === 1 ? "night" : "nights"} × {peso.format(room.rate)}</span>
                <strong>{peso.format(nights * room.rate)}</strong>
              </div>
              <button type="submit" className="hotel-button">Simulate booking</button>
              {confirmation && <div className="hotel-confirmation" role="status">
                <strong>Demo booking confirmed</strong>
                <p>{confirmation.room} · {confirmation.guests} {confirmation.guests === 1 ? "guest" : "guests"}</p>
                <p>{confirmation.arrival} to {confirmation.departure} · {confirmation.nights} {confirmation.nights === 1 ? "night" : "nights"} · {peso.format(confirmation.total)}</p>
              </div>}
            </form>
          </div>
        </section>
      </main>
      <footer className="hotel-wrap hotel-footer">
        <span>Tawi-Tawi Haven Hotel</span>
        <a href="https://rovm.netlify.app/#projects">Richard Oliver Martin’s portfolio</a>
      </footer>
    </div>
  );
}
