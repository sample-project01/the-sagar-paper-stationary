import { FiClock, FiMail, FiMap, FiMapPin, FiPhone } from 'react-icons/fi';

const hours = [
  { day: 'Monday', time: '10:00 AM - 8:30 PM' },
  { day: 'Tuesday', time: '10:00 AM - 8:30 PM' },
  { day: 'Wednesday', time: '10:00 AM - 8:30 PM' },
  { day: 'Thursday', time: '10:00 AM - 8:30 PM' },
  { day: 'Friday', time: '10:00 AM - 8:30 PM' },
  { day: 'Saturday', time: '10:00 AM - 8:30 PM' },
  { day: 'Sunday', time: 'Closed' },
];

function Visit() {
  return (
    <div className="art-grid">
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-brush">Visit & Contact</p>
          <h1 className="mt-4 text-5xl font-black tracking-[-0.055em] md:text-7xl">Come Say Hello</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-ink">
            Bring your project list, ask for recommendations, and compare materials in person at our local Sagar store.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2.4rem] border border-graphite/10 bg-white/75 p-7 shadow-xl shadow-graphite/5 backdrop-blur md:p-9">
            <span className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-3xl bg-teal-artist text-3xl text-white shadow-lg shadow-teal-artist/20">
              <FiMapPin />
            </span>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-artist">Store Info</p>
            <h2 className="mt-4 text-4xl font-black tracking-[-0.05em] md:text-5xl">The Sagar paper and stationary</h2>
            <p className="mt-5 text-2xl font-bold leading-snug text-graphite/80">Katra bazar teen batti sagar</p>

            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <a href="tel:+919876543210" className="rounded-3xl bg-canvas p-5 transition hover:-translate-y-0.5 hover:bg-canvas-deep">
                <FiPhone className="mb-4 text-2xl text-teal-artist" />
                <p className="text-sm font-black uppercase tracking-[0.18em] text-muted-ink">Phone</p>
                <p className="mt-2 text-lg font-black">+91 98765 43210</p>
              </a>
              <a href="mailto:hello@sagarpaperstationary.in" className="rounded-3xl bg-canvas p-5 transition hover:-translate-y-0.5 hover:bg-canvas-deep">
                <FiMail className="mb-4 text-2xl text-teal-artist" />
                <p className="text-sm font-black uppercase tracking-[0.18em] text-muted-ink">Email</p>
                <p className="mt-2 break-words text-lg font-black">hello@sagarpaperstationary.in</p>
              </a>
            </div>
          </div>

          <div className="rounded-[2.4rem] border border-graphite/10 bg-graphite p-7 text-canvas shadow-xl shadow-graphite/10 md:p-9">
            <div className="mb-7 flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-amber-brush text-2xl text-graphite">
                <FiClock />
              </span>
              <div>
                <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-brush">Weekly Schedule</p>
                <h2 className="text-3xl font-black tracking-[-0.04em]">Hours of Operation</h2>
              </div>
            </div>

            <div className="space-y-3">
              {hours.map((item) => (
                <div key={item.day} className="flex items-center justify-between rounded-2xl bg-canvas/8 px-4 py-3 text-sm">
                  <span className="font-bold">{item.day}</span>
                  <span className={item.time === 'Closed' ? 'font-black text-rose-paper' : 'font-black text-canvas'}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[2.5rem] border border-graphite/10 bg-white/70 p-4 shadow-xl shadow-graphite/5 backdrop-blur">
          <div className="grid min-h-[360px] place-items-center rounded-[2rem] bg-gradient-to-br from-neutral-200 to-neutral-300 text-center text-graphite/70">
            <div>
              <FiMap className="mx-auto mb-4 text-6xl text-graphite/45" />
              <p className="text-sm font-black uppercase tracking-[0.25em] text-graphite/50">Map Placeholder</p>
              <h2 className="mt-3 text-3xl font-black text-graphite">Embedded Google Map Goes Here</h2>
              <p className="mt-2 text-muted-ink">Katra bazar teen batti sagar</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Visit;
