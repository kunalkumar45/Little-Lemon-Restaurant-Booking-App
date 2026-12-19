import { useReducer, useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import BookingForm from "./components/BookingForm.jsx";
import { fetchAPI, submitAPI } from "./api/bookingApi.js";
import { getToday } from "./utils/date.js";

function initializeTimes() {
  return fetchAPI(new Date(getToday() + "T12:00:00"));
}

function updateTimes(state, action) {
  if (action.type === "dateChanged") {
    return fetchAPI(new Date(action.date + "T12:00:00"));
  }
  return state;
}

export default function App() {
  const [availableTimes, dispatch] = useReducer(
    updateTimes,
    undefined,
    initializeTimes,
  );
  const [confirmation, setConfirmation] = useState(null);
  const today = getToday();

  function handleDateChange(date) {
    dispatch({ type: "dateChanged", date });
  }

  function handleBooking(formData) {
    const success = submitAPI(formData);
    if (success) setConfirmation(formData);
    return success;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-content">
            <p className="eyebrow">CHICAGO · MEDITERRANEAN KITCHEN</p>
            <h1 id="hero-title">Little Lemon</h1>
            <h2>
              A little zest.
              <br />A lot of flavor.
            </h2>
            <p className="hero-copy">
              A neighborhood bistro serving fresh, vibrant Mediterranean food
              with a modern twist. Come hungry, leave happy.
            </p>
            <a className="primary-button hero-button" href="#booking">
              Reserve a table <span aria-hidden="true">→</span>
            </a>
          </div>
          <div
            className="hero-art"
            role="img"
            aria-label="Mediterranean meal with fresh vegetables, lemon and herbs"
          >
            <div className="hero-circle">
              <span>
                FRESH
                <br />& LOCAL
              </span>
            </div>
            <div className="hero-food">🥗</div>
            <span className="art-lemon lemon-one">🍋</span>
            <span className="art-lemon lemon-two">🍋</span>
          </div>
        </section>

        <section
          className="highlights"
          id="menu"
          aria-labelledby="menu-heading"
        >
          <div className="section-heading">
            <div>
              <p className="eyebrow">MADE WITH LOVE</p>
              <h2 id="menu-heading">A taste of the Mediterranean</h2>
            </div>
            <span className="menu-tag">Seasonal menu</span>
          </div>
          <div className="menu-cards">
            <article className="menu-card">
              <div className="dish-image dish-one" aria-hidden="true">
                🥙
              </div>
              <div className="dish-content">
                <div className="dish-title">
                  <h3>Greek mezze plate</h3>
                  <strong>$12.50</strong>
                </div>
                <p>Hummus, warm pita, olives and crisp garden vegetables.</p>
              </div>
            </article>
            <article className="menu-card">
              <div className="dish-image dish-two" aria-hidden="true">
                🍋
              </div>
              <div className="dish-content">
                <div className="dish-title">
                  <h3>Lemon herb pasta</h3>
                  <strong>$18.00</strong>
                </div>
                <p>Fresh pasta tossed with lemon, herbs and parmesan.</p>
              </div>
            </article>
            <article className="menu-card">
              <div className="dish-image dish-three" aria-hidden="true">
                🥗
              </div>
              <div className="dish-content">
                <div className="dish-title">
                  <h3>Little Lemon salad</h3>
                  <strong>$14.00</strong>
                </div>
                <p>Seasonal greens, feta, cucumber and our house dressing.</p>
              </div>
            </article>
          </div>
        </section>

        <section
          className="booking-section"
          id="booking"
          aria-labelledby="booking-title"
        >
          <div className="booking-aside">
            <p className="eyebrow">GOOD FOOD. GOOD COMPANY.</p>
            <h2>
              Your evening
              <br />
              starts here.
            </h2>
            <p>
              Whether it’s a casual dinner, a birthday, or a catch-up with
              friends, we’ll save you a seat.
            </p>
            <div className="booking-detail">
              <span aria-hidden="true">◷</span>
              <div>
                <strong>Opening hours</strong>
                <small>Tuesday – Sunday · 5:00 PM – 10:00 PM</small>
              </div>
            </div>
            <div className="booking-detail">
              <span aria-hidden="true">⌖</span>
              <div>
                <strong>Find us</strong>
                <small>123 Lemon Street, Chicago, IL</small>
              </div>
            </div>
          </div>
          <div className="booking-panel">
            <BookingForm
              availableTimes={availableTimes}
              onDateChange={handleDateChange}
              onSubmit={handleBooking}
              minDate={today}
            />
            {confirmation && (
              <span className="sr-only" role="status">
                Your booking has been submitted.
              </span>
            )}
          </div>
        </section>

        <section
          className="about-strip"
          id="about"
          aria-labelledby="about-heading"
        >
          <div>
            <p className="eyebrow">OUR LITTLE STORY</p>
            <h2 id="about-heading">
              Good ingredients.
              <br />
              Great memories.
            </h2>
          </div>
          <p>
            Inspired by the sun-soaked flavors of the Mediterranean, Little
            Lemon brings people together around simple, beautiful food. We
            believe every meal deserves a little celebration.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}

export { initializeTimes, updateTimes };
