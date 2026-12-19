import { useMemo, useState } from "react";

const occasions = [
  "Birthday",
  "Anniversary",
  "Engagement",
  "Date night",
  "Other",
];

export default function BookingForm({
  availableTimes,
  onDateChange,
  onSubmit,
  minDate,
}) {
  const [form, setForm] = useState({
    date: minDate,
    time: availableTimes[0] || "",
    guests: "2",
    occasion: "Birthday",
    name: "",
    email: "",
    phone: "",
    requests: "",
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const times = useMemo(() => availableTimes, [availableTimes]);

  function update(field, value) {
    setForm((current) =>
      field === "date"
        ? { ...current, date: value, time: "" }
        : { ...current, [field]: value },
    );
    setErrors((current) => ({
      ...current,
      [field]: "",
      ...(field === "date" ? { time: "" } : {}),
    }));
    if (field === "date") onDateChange(value);
  }

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.date || form.date < minDate)
      next.date = "Choose today or a future date.";
    if (!form.time || !times.includes(form.time))
      next.time = "Please choose an available time.";
    if (!form.guests || Number(form.guests) < 1 || Number(form.guests) > 10)
      next.guests = "Choose between 1 and 10 guests.";
    if (!form.phone.trim()) next.phone = "Please enter a contact number.";
    return next;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setSubmitted(false);
      return;
    }
    const success = onSubmit(form);
    setSubmitted(Boolean(success));
  }

  const fieldError = (field) =>
    errors[field] ? (
      <span className="error" id={`${field}-error`}>
        {errors[field]}
      </span>
    ) : null;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate>
      <div className="form-intro">
        <p className="eyebrow">YOUR TABLE IS WAITING</p>
        <h2 id="booking-title">Make a reservation</h2>
        <p>Choose a date and time. We’ll take care of the rest.</p>
      </div>

      {submitted && (
        <div className="success-message" role="status" aria-live="polite">
          <strong>Reservation request received!</strong>
          <span>We look forward to welcoming you, {form.name}.</span>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="booking-name">
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id="booking-name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {fieldError("name")}
        </div>
        <div className="field">
          <label htmlFor="booking-email">
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id="booking-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {fieldError("email")}
        </div>
        <div className="field">
          <label htmlFor="booking-phone">
            Phone number <span aria-hidden="true">*</span>
          </label>
          <input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {fieldError("phone")}
        </div>
        <div className="field">
          <label htmlFor="booking-date">
            Choose date <span aria-hidden="true">*</span>
          </label>
          <input
            id="booking-date"
            name="date"
            type="date"
            min={minDate}
            value={form.date}
            onChange={(e) => update("date", e.target.value)}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
          />
          {fieldError("date")}
        </div>
        <div className="field">
          <label htmlFor="booking-time">
            Choose time <span aria-hidden="true">*</span>
          </label>
          <select
            id="booking-time"
            name="time"
            value={form.time}
            onChange={(e) => update("time", e.target.value)}
            disabled={!times.length}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "time-error" : undefined}
          >
            <option value="">Select a time</option>
            {times.map((time) => (
              <option value={time} key={time}>
                {time}
              </option>
            ))}
          </select>
          {fieldError("time")}
          {!times.length && (
            <span className="helper">
              No times available for this date. Please choose another day.
            </span>
          )}
        </div>
        <div className="field">
          <label htmlFor="booking-guests">
            Number of guests <span aria-hidden="true">*</span>
          </label>
          <select
            id="booking-guests"
            name="guests"
            value={form.guests}
            onChange={(e) => update("guests", e.target.value)}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "guests-error" : undefined}
          >
            {Array.from({ length: 10 }, (_, index) => (
              <option value={index + 1} key={index}>
                {index + 1} {index === 0 ? "guest" : "guests"}
              </option>
            ))}
          </select>
          {fieldError("guests")}
        </div>
        <div className="field">
          <label htmlFor="booking-occasion">Occasion</label>
          <select
            id="booking-occasion"
            name="occasion"
            value={form.occasion}
            onChange={(e) => update("occasion", e.target.value)}
          >
            {occasions.map((occasion) => (
              <option key={occasion}>{occasion}</option>
            ))}
          </select>
        </div>
        <div className="field field-wide">
          <label htmlFor="booking-requests">
            Special requests <span className="optional">(optional)</span>
          </label>
          <textarea
            id="booking-requests"
            name="requests"
            rows="3"
            maxLength="300"
            placeholder="Allergies, accessibility needs, or a special note..."
            value={form.requests}
            onChange={(e) => update("requests", e.target.value)}
          />
        </div>
      </div>
      <button
        className="primary-button submit-button"
        type="submit"
        disabled={!times.length}
      >
        Reserve your table <span aria-hidden="true">→</span>
      </button>
      <p className="form-note">
        * Required fields. This demo does not process payments.
      </p>
    </form>
  );
}
