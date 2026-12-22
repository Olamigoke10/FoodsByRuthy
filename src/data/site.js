export const SITE = {
  name: "FoodsByRuthy",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "hello@foodsbyruthy.com",
  street: "142 Oak Street",
  city: "Riverside, CA 92501",
  timeZone: "America/Los_Angeles",
  since: 2010,
  openHour: 11,
  closeHour: 22,
  closedDay: 1, // Monday
};

export const DIRECTIONS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(`${SITE.street}, ${SITE.city}`);

export const NAV_LINKS = [
  { to: "/menu", label: "Menu" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export const formatTime = (value) => {
  const [h, m] = value.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
};

// Every half hour from opening until an hour before close.
export const TIME_SLOTS = Array.from(
  { length: (SITE.closeHour - 1 - SITE.openHour) * 2 + 1 },
  (_, i) => `${SITE.openHour + Math.floor(i / 2)}:${i % 2 ? "30" : "00"}`
);

export const GUEST_OPTIONS = ["1", "2", "3", "4", "5", "6", "7", "8", "9+"];

export const guestLabel = (n) =>
  n === "9+" ? "9 or more" : `${n} ${n === "1" ? "guest" : "guests"}`;

export const todayISO = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const isClosedOn = (iso) =>
  Boolean(iso) && new Date(`${iso}T12:00`).getDay() === SITE.closedDay;
