import { Link } from 'react-router-dom';
import { FiArrowRight, FiMapPin } from 'react-icons/fi';
import { GiPencilBrush, GiNotebook, GiPaintBrush } from 'react-icons/gi';

const categories = [
  {
    title: 'Professional Pencils',
    text: 'Graphite, charcoal, technical leads, and rich sketching grades for disciplined line work.',
    icon: GiPencilBrush,
    accent: 'bg-teal-artist',
  },
  {
    title: 'Sketchbooks',
    text: 'Spiral, hardbound, watercolor, and toned paper journals selected for texture and durability.',
    icon: GiNotebook,
    accent: 'bg-amber-brush',
  },
  {
    title: 'Paints & Brushes',
    text: 'Watercolors, acrylics, poster colors, round brushes, flats, liners, and palette essentials.',
    icon: GiPaintBrush,
    accent: 'bg-rose-paper',
  },
];

function Home() {
  return (
    <div>
      <section className="art-grid relative overflow-hidden">
        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-teal-artist/15 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber-brush/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-[1.1fr_0.9fr] md:py-28 lg:px-8">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal-artist/20 bg-white/70 px-4 py-2 text-sm font-bold text-teal-dark shadow-sm">
              <span className="h-2 w-2 rounded-full bg-teal-artist" />
              Premium art materials in the heart of Sagar
            </span>
            <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.055em] text-graphite sm:text-6xl lg:text-7xl">
              Unleash Your Creativity with Premium Supplies
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-ink">
              For generations of local students, hobby artists, designers, and professionals, The Sagar paper and stationary has been a trusted stop for fine papers, true pigments, precision tools, and everyday creative essentials in Sagar.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/catalog"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-artist px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-white shadow-xl shadow-teal-artist/25 transition hover:-translate-y-0.5 hover:bg-teal-dark"
              >
                Browse Our Catalog <FiArrowRight />
              </Link>
              <Link
                to="/visit"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-graphite/15 bg-white/80 px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-graphite transition hover:-translate-y-0.5 hover:border-graphite/30"
              >
                Plan Your Visit <FiMapPin />
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 right-6 h-24 w-24 rounded-full bg-amber-brush" />
            <div className="absolute -bottom-8 left-4 h-28 w-28 rounded-[2rem] bg-teal-artist/80" />
            <div className="relative rounded-[2.4rem] border border-graphite/10 bg-white/65 p-4 shadow-2xl shadow-graphite/10 backdrop-blur">
              <div className="overflow-hidden rounded-[1.8rem]">
                <img
                  src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80"
                  alt="Premium sketching tools and paints on an artist table"
                  className="h-[470px] w-full object-cover"
                />
              </div>
              <div className="absolute bottom-8 left-8 right-8 rounded-3xl bg-canvas/90 p-5 shadow-xl backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-artist">Touch. Test. Choose.</p>
                <p className="mt-2 text-xl font-black">Feel paper grain and pigment flow before taking supplies home.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-brush">Featured Categories</p>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em]">Everything for a fresh page</h2>
          </div>
          <p className="max-w-xl text-muted-ink">Explore core supplies online, then visit our Katra bazar store for the exact texture, shade, and grip that fits your hand.</p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                to="/catalog"
                key={category.title}
                className="group rounded-[2rem] border border-graphite/10 bg-white/70 p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-graphite/10"
              >
                <span className={`mb-8 grid h-16 w-16 place-items-center rounded-3xl ${category.accent} text-3xl text-white transition group-hover:rotate-6`}>
                  <Icon />
                </span>
                <h3 className="text-2xl font-black tracking-[-0.03em]">{category.title}</h3>
                <p className="mt-4 leading-7 text-muted-ink">{category.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-black uppercase tracking-[0.18em] text-teal-artist">
                  View category <FiArrowRight />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="px-5 pb-20 lg:px-8">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-graphite text-canvas shadow-2xl shadow-graphite/15">
          <div className="grid gap-8 p-8 md:grid-cols-[1fr_0.55fr] md:p-12">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-amber-brush">Visit Us Banner</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-black tracking-[-0.04em] md:text-5xl">
                We believe art is tactile. Visit our store at Katra bazar to feel the paper and test the colors before you buy.
              </h2>
            </div>
            <div className="flex items-end md:justify-end">
              <Link to="/visit" className="inline-flex items-center gap-2 rounded-full bg-canvas px-7 py-4 text-sm font-black uppercase tracking-[0.18em] text-graphite transition hover:-translate-y-0.5">
                Get Directions <FiMapPin />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
