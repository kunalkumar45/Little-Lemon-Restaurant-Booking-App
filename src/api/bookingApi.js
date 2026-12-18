// The course's Little Lemon API exposes fetchAPI(date) and submitAPI(formData).
// These local implementations keep the project fully usable without external credentials.
const openingTimes = [
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
];

export function fetchAPI(date) {
  const day = new Date(date).getDay();
  // Vary the available slots slightly by day to demonstrate date-dependent availability.
  if (day === 2) return openingTimes.filter((_, index) => index % 2 === 0);
  if (day === 3)
    return openingTimes.filter((time) => time !== "17:00" && time !== "21:30");
  return [...openingTimes];
}

export function submitAPI(formData) {
  return Boolean(formData && formData.date && formData.time && formData.guests);
}

export { openingTimes };
