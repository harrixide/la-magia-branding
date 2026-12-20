import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Instagram, MapPin, Menu, Phone, Scissors, X } from "lucide-react";

const PHONE = "(908) 540-2337";
const PHONE_HREF = "tel:+19085402337";
const ADDRESS = "5 East St, Bound Brook, New Jersey 08805";
const MAPS = "https://maps.google.com/?q=5+East+St,+Bound+Brook,+NJ+08805";
const IG = "https://instagram.com/lamagia.barbershop";
const BASE = import.meta.env.BASE_URL;
const image = (name: string) => `${BASE}images/${name}`;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "La Magia Barbershop | Bound Brook, NJ" },
      {
        name: "description",
        content:
          "La Magia Barbershop in Bound Brook, New Jersey. Appointments and walk-ins welcome. Call (908) 540-2337.",
      },
    ],
  }),
  component: Index,
});

const services = [
  { name: "Haircut", detail: "Classic cuts, tapers and modern styles", price: "Ask for price" },
  { name: "Skin Fade", detail: "Clean blend with a sharp finish", price: "Ask for price" },
  { name: "Haircut + Beard", detail: "Full cut with beard shape-up", price: "Ask for price" },
  { name: "Kids Cut", detail: "Patient, comfortable cuts for kids", price: "Ask for price" },
  { name: "Designs", detail: "Custom line work and freehand designs", price: "Ask for price" },
  { name: "Braids & Specialty", detail: "Specialty styling and braids", price: "Ask for price" },
];

const gallery = Array.from({ length: 8 }, (_, i) => ({
  src: image(`gallery-${i + 1}.jpg`),
  alt: `La Magia Barbershop work ${i + 1}`,
}));

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (window.location.hash !== "#booking") return;
    const frame = window.requestAnimationFrame(() => document.getElementById("booking")?.scrollIntoView({ block: "start", behavior: "instant" }));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <a href="#home" className="flex items-center gap-3" aria-label="La Magia Barbershop home">
            <ImageSlot
              src={image("logo.png")}
              alt="La Magia Barbershop logo"
              className="h-12 w-12 rounded-full"
              label="Logo"
            />
            <div>
              <p className="brand-name">La Magia</p>
              <p className="text-sm text-muted-foreground">Barbershop · Bound Brook, NJ</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            <a className="nav-link" href="#story">Our Story</a>
            <a className="nav-link" href="#services">Services</a>
            <a className="nav-link" href="#work">Our Work</a>
            <a className="nav-link" href="#visit">Visit</a>
            <a className="primary-button" href="#booking">Book Appointment</a>
          </nav>

          <button
            className="rounded-lg border border-border p-2 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-border bg-background px-4 py-4 md:hidden">
            {["story", "services", "work", "visit", "booking"].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                className="block py-3 text-base capitalize"
                onClick={() => setMenuOpen(false)}
              >
                {section === "booking" ? "Book Appointment" : section === "work" ? "Our Work" : section === "story" ? "Our Story" : section}
              </a>
            ))}
          </nav>
        )}
      </header>

      <section id="home" className="welcome-section">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          <div className="max-w-xl">
            <p className="eyebrow">Your neighborhood barbershop</p>
            <h1 className="mt-4 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Come in comfortable.<br />Leave looking fresh.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">
              Good cuts, good conversation, and a shop that feels like home. La Magia welcomes appointments and walk-ins in the heart of Bound Brook.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a className="primary-button large-button" href="#booking">Book an Appointment</a>
              <a className="secondary-button large-button" href={PHONE_HREF}>
                <Phone className="h-4 w-4" /> {PHONE}
              </a>
            </div>
          </div>

          <div className="photo-frame aspect-[4/3]">
            <ImageSlot
              src={image("hero.jpg")}
              alt="Inside La Magia Barbershop"
              className="h-full w-full"
              label="Upload hero.jpg"
            />
          </div>
        </div>
      </section>

      <section id="story" className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 md:grid-cols-[0.9fr_1.1fr] md:px-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="photo-frame aspect-[4/5]">
              <ImageSlot src={image("gallery-4.jpg")} alt="La Magia shop interior" className="h-full w-full" label="gallery-4.jpg" />
            </div>
            <div className="photo-frame mt-10 aspect-[4/5]">
              <ImageSlot src={image("gallery-5.jpg")} alt="La Magia storefront" className="h-full w-full" label="gallery-5.jpg" />
            </div>
          </div>

          <div className="self-center">
            <p className="eyebrow">Our story</p>
            <h2 className="section-title">A local shop built around the people in the chair.</h2>
            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              La Magia Barbershop serves Bound Brook with a simple idea: every person who walks in should feel welcome, listened to, and confident when they leave.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted-foreground">
              Whether you come in for a regular cut, a fade, beard work, a design, or a new style, the focus is on taking the time to get it right. Appointments are available, and walk-ins are always welcome.
            </p>
            <div className="mt-8 flex flex-wrap gap-5 text-sm">
              <span className="story-note">Appointments welcome</span>
              <span className="story-note">Walk-ins welcome</span>
              <span className="story-note">All ages</span>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-pad bg-surface">
        <div className="mx-auto max-w-5xl px-4 md:px-6">
          <div className="text-center">
            <p className="eyebrow">Services & pricing</p>
            <h2 className="section-title mx-auto max-w-2xl">Straightforward services. No complicated menu.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Prices can be added whenever the shop is ready. For now, customers can call or request an appointment for the exact service they want.
            </p>
          </div>

          <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card px-5 sm:px-8">
            {services.map((service) => (
              <div key={service.name} className="grid gap-2 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
                <div>
                  <h3 className="text-xl font-semibold">{service.name}</h3>
                  <p className="mt-1 text-muted-foreground">{service.detail}</p>
                </div>
                <p className="font-medium text-primary">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="section-pad">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Our work</p>
              <h2 className="section-title">A few cuts from the shop.</h2>
            </div>
            <a href={IG} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-medium text-primary">
              <Instagram className="h-4 w-4" /> See more on Instagram
            </a>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {gallery.map((item, index) => (
              <div key={item.src} className={`photo-frame ${index === 0 || index === 5 ? "col-span-2 aspect-[4/3]" : "aspect-square"}`}>
                <ImageSlot src={item.src} alt={item.alt} className="h-full w-full" label={`gallery-${index + 1}.jpg`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="booking" className="section-pad bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[0.85fr_1.15fr] md:px-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] opacity-75">Online booking preview</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Your barber. Your time.</h2>
            <p className="mt-5 max-w-md text-lg leading-8 opacity-85">
              Choose a service, select your barber and find a time that works for you.
            </p>
            <p className="mt-4 max-w-md rounded-xl border border-white/20 bg-black/25 p-4 text-sm leading-6">
              Demo only. Availability is simulated. For real appointments, please call the shop.
            </p>
            <div className="mt-8 space-y-3 text-base">
              <a href={PHONE_HREF} className="flex items-center gap-3"><Phone className="h-5 w-5" /> {PHONE}</a>
              <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0" /> {ADDRESS}</p>
            </div>
          </div>

          <BookingDemo />
        </div>
      </section>

      <section id="visit" className="section-pad">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:px-6">
          <div>
            <p className="eyebrow">Come by the shop</p>
            <h2 className="section-title">La Magia Barbershop</h2>
            <div className="mt-7 space-y-5 text-lg">
              <p className="flex items-start gap-3"><MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" /> {ADDRESS}</p>
              <a href={PHONE_HREF} className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary" /> {PHONE}</a>
              <a href={IG} target="_blank" rel="noreferrer" className="flex items-center gap-3"><Instagram className="h-5 w-5 text-primary" /> @lamagia.barbershop</a>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-button" href={MAPS} target="_blank" rel="noreferrer">Get Directions</a>
              <a className="secondary-button" href={PHONE_HREF}>Call the Shop</a>
            </div>
          </div>

          <div className="photo-frame aspect-[4/3]">
            <ImageSlot src={image("gallery-5.jpg")} alt="La Magia Barbershop storefront" className="h-full w-full" label="gallery-5.jpg" />
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p>© {new Date().getFullYear()} La Magia Barbershop. Bound Brook, New Jersey.</p>
          <div className="flex gap-5">
            <a href={IG} target="_blank" rel="noreferrer">Instagram</a>
            <a href={PHONE_HREF}>Call</a>
          </div>
        </div>
      </footer>
    </main>
  );
}


const demoBarbers = ["Jefry", "Denny", "Steven"];
const demoServices = [
  { name: "Haircut", minutes: 30 },
  { name: "Skin Fade", minutes: 45 },
  { name: "Haircut + Beard", minutes: 60 },
  { name: "Kids Cut", minutes: 30 },
  { name: "Beard Trim", minutes: 15 },
  { name: "Designs", minutes: 45 },
];

function demoDate(offset: number) {
  const value = new Date();
  value.setDate(value.getDate() + offset);
  return [value.getFullYear(), String(value.getMonth() + 1).padStart(2, "0"), String(value.getDate()).padStart(2, "0")].join("-");
}

function timeLabel(minutes: number) {
  const hours = Math.floor(minutes / 60);
  return `${hours % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hours < 12 ? "AM" : "PM"}`;
}

type DemoBooking = { barber: string; date: string; start: number; end: number };

function BookingDemo() {
  const [service, setService] = useState("Haircut");
  const [barber, setBarber] = useState("Denny");
  const [date, setDate] = useState(() => demoDate(1));
  const [time, setTime] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [reservations, setReservations] = useState<DemoBooking[]>([]);
  const selectedService = demoServices.find((item) => item.name === service);
  const duration = selectedService?.minutes ?? 30;
  const day = new Date(date + "T12:00:00");
  const closing = day.getDay() === 0 ? 19 * 60 : 19 * 60 + 30;
  const seed = (day.getDate() + demoBarbers.indexOf(barber) * 2) % 5;
  const busy = [
    { start: 9 * 60 + seed * 30, end: 9 * 60 + seed * 30 + 60 },
    { start: 12 * 60 + 30, end: 13 * 60 + 30 },
    { start: 15 * 60 + seed * 15, end: 16 * 60 + seed * 15 },
    ...reservations.filter((item) => item.barber === barber && item.date === date),
  ];
  const booked = (start: number) => busy.some((item) => start < item.end && start + duration > item.start);
  const slots = Array.from({ length: Math.max(0, Math.floor((closing - 9 * 60 - duration) / 30) + 1) }, (_, i) => 9 * 60 + i * 30);
  const fullDate = day.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  const canChoose = !!selectedService && !!barber && !!date && date >= demoDate(1) && date <= demoDate(30);
  const canConfirm = canChoose && time !== null && slots.includes(time) && !booked(time);
  return (
    <div className="rounded-2xl border border-white/15 bg-background p-5 text-foreground shadow-2xl sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-2xl font-semibold">Book an appointment</h3>
        <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">Demo</span>
      </div>
      {confirmed && time !== null ? (
        <div role="status" className="space-y-5">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/20 text-xl text-emerald-300">✓</div>
            <h4 className="text-xl font-semibold text-emerald-300">Demo appointment confirmed</h4>
            <p className="mt-2 text-sm text-muted-foreground">No real appointment was created and no information was sent.</p>
          </div>
          <dl className="grid grid-cols-2 gap-3 rounded-xl border border-border p-4 text-sm">
            <dt className="text-muted-foreground">Barber</dt><dd className="font-semibold">{barber}</dd>
            <dt className="text-muted-foreground">Service</dt><dd className="font-semibold">{service}</dd>
            <dt className="text-muted-foreground">Date</dt><dd className="font-semibold">{fullDate}</dd>
            <dt className="text-muted-foreground">Time</dt><dd className="font-semibold">{timeLabel(time)} to {timeLabel(time + duration)} · {duration} min</dd>
          </dl>
          <button className="primary-button w-full justify-center" type="button" onClick={() => { setConfirmed(false); setTime(null); }}>Book another demo appointment</button>
          <p className="text-xs text-muted-foreground">The selected time is now marked unavailable in this demo session.</p>
        </div>
      ) : (
        <form onSubmit={(event) => {
          event.preventDefault();
          if (!canConfirm || time === null) return;
          setReservations((previous) => [...previous, { barber, date, start: time, end: time + duration }]);
          setConfirmed(true);
        }}>
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label="Choose service">
              <select required value={service} onChange={(event) => { setService(event.target.value); setTime(null); }}>
                <option value="" disabled>Select a service</option>
                {demoServices.map((item) => <option key={item.name} value={item.name}>{item.name} ({item.minutes} min)</option>)}
              </select>
            </FormField>
            <FormField label="Book with">
              <select required value={barber} onChange={(event) => { setBarber(event.target.value); setTime(null); }}>
                <option value="" disabled>Choose a barber</option>
                {demoBarbers.map((name) => <option key={name} value={name}>{name}</option>)}
              </select>
            </FormField>
          </div>
          <div className="mt-5">
            <FormField label="Choose date">
              <input type="date" required min={demoDate(1)} max={demoDate(30)} value={date} onChange={(event) => { setDate(event.target.value); setTime(null); }} style={{ colorScheme: "dark" }} />
            </FormField>
          </div>
          <fieldset className="mt-6 min-w-0">
            <legend className="text-sm font-bold">Choose available time</legend>
            {canChoose ? (
              <>
                <p className="mt-2 text-sm text-muted-foreground">{fullDate} · Eastern time · {duration} min service</p>
                <p className="mt-1 text-xs text-muted-foreground">Only times with a full {duration}-minute opening can be selected.</p>
                <div className="mt-3 flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Available</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-zinc-500" /> Booked or overlapping</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((slot) => {
                    const unavailable = booked(slot);
                    return <button type="button" key={slot} disabled={unavailable} aria-pressed={time === slot} aria-label={`${timeLabel(slot)}${unavailable ? ", unavailable" : ", available"}`} onClick={() => setTime(slot)}
                      className={`min-h-10 rounded-lg border px-1 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:text-sm ${unavailable ? "cursor-not-allowed border-border bg-muted/40 text-zinc-500 line-through" : time === slot ? "border-primary bg-primary text-white" : "border-emerald-500/25 bg-emerald-500/5 text-emerald-200 hover:bg-emerald-500/20"}`}>
                      {timeLabel(slot)}
                    </button>;
                  })}
                </div>
              </>
            ) : <p className="mt-3 rounded-lg border border-border bg-muted p-4 text-sm text-muted-foreground">Select a service, barber and date to view available times.</p>}
          </fieldset>
          {canConfirm && time !== null && (
            <div className="mt-5 rounded-xl border border-border bg-card p-4">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div><p className="font-semibold">{service} with {barber}</p><p className="mt-1 text-sm text-muted-foreground">{fullDate}, {timeLabel(time)} to {timeLabel(time + duration)} · {duration} min</p></div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground">In the live version, customers would provide their contact details here. This preview uses a sample customer and does not collect personal information.</p>
            </div>
          )}
          <button className="primary-button mt-5 w-full justify-center py-3.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0" type="submit" disabled={!canConfirm}>Confirm demo appointment</button>
        </form>
      )}
    </div>
  );
}

function ImageSlot({ src, alt, className, label }: { src: string; alt: string; className?: string; label: string }) {
  return (
    <div className={`image-slot ${className ?? ""}`}>
      <div className="image-placeholder"><Scissors className="h-6 w-6" /><span>{label}</span></div>
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        onError={(event) => { event.currentTarget.style.display = "none"; }}
      />
    </div>
  );
}

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="form-field">
      <span>{label}</span>
      {children}
    </label>
  );
}
