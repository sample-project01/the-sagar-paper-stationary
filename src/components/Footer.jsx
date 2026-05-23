import { FiMapPin, FiClock } from 'react-icons/fi';
import { PiPaintBrushBroadDuotone } from 'react-icons/pi';

function Footer() {
  return (
    <footer className="border-t border-graphite/10 bg-graphite text-canvas">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-canvas text-2xl text-teal-artist">
              <PiPaintBrushBroadDuotone />
            </span>
            <div>
              <p className="font-black">The Sagar paper and stationary</p>
              <p className="text-sm text-canvas/65">Fine art supplies for hands-on creators.</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-canvas/70">
            A tactile local catalog for artists, students, architects, and makers in Sagar. No cart, no checkout — just curated materials waiting for you in-store.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-brush">Find Us</h3>
          <p className="flex items-start gap-2 text-sm text-canvas/75"><FiMapPin className="mt-1 shrink-0" /> Katra bazar teen batti sagar</p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-amber-brush">Store Hours</h3>
          <p className="flex items-center gap-2 text-sm text-canvas/75"><FiClock /> Mon - Sat: 10:00 AM - 8:30 PM</p>
          <p className="mt-2 text-sm text-canvas/55">Sunday: Closed</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
