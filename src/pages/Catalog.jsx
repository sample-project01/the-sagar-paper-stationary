import { FiMapPin } from 'react-icons/fi';

const products = [
  {
    name: 'Graphite Sketching Set (12 pcs)',
    description: 'Balanced 2H to 8B pencils for crisp outlines and velvet shadows.',
    price: '₹349',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: '300gsm Cold-Pressed Watercolor Pad',
    description: 'Acid-free textured sheets that hold washes without buckling.',
    price: '₹620',
    image: 'https://images.unsplash.com/photo-1515405295579-ba7b45403062?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Artist Kneaded Eraser Twin Pack',
    description: 'Lift graphite gently, shape highlights, and clean soft charcoal marks.',
    price: '₹110',
    image: 'https://images.unsplash.com/photo-1516972810927-80185027ca84?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Soft Pastel Color Box (24 Shades)',
    description: 'Creamy, blendable color sticks for expressive landscapes and portraits.',
    price: '₹499',
    image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Round Brush Set - Synthetic Sable',
    description: 'Pointed rounds for watercolor detailing, lettering, and fine edges.',
    price: '₹285',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Acrylic Paint Tubes (12 Colors)',
    description: 'Bold student-friendly acrylics with smooth coverage and quick drying.',
    price: '₹540',
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Hardbound A5 Sketchbook - Ivory Paper',
    description: 'Travel-ready journal with lay-flat pages for daily sketch practice.',
    price: '₹390',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Charcoal Drawing Kit',
    description: 'Willow sticks, compressed charcoal, stump, and sharpener for dramatic tones.',
    price: '₹450',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
  },
];

function Catalog() {
  return (
    <div className="art-grid">
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10 max-w-3xl">
          <p className="text-sm font-black uppercase tracking-[0.25em] text-teal-artist">Digital Catalog</p>
          <h1 className="mt-4 text-5xl font-black tracking-[-0.055em] md:text-6xl">Our Collection - Available In-Store</h1>
          <p className="mt-5 text-lg leading-8 text-muted-ink">
            Browse a handpicked preview of drawing materials and fine art essentials. Prices are indicative; visit The Sagar paper and stationary to check current availability, compare textures, and choose in person.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article
              key={product.name}
              className="group overflow-hidden rounded-[2rem] border border-graphite/10 bg-white/75 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-graphite/10"
            >
              <div className="relative h-56 overflow-hidden bg-canvas-deep">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-graphite/45 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-canvas px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-teal-dark shadow-sm">
                  In Store
                </span>
              </div>

              <div className="p-5">
                <h2 className="min-h-14 text-xl font-black leading-tight tracking-[-0.03em]">{product.name}</h2>
                <p className="mt-3 min-h-12 text-sm leading-6 text-muted-ink">{product.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="text-2xl font-black text-graphite">{product.price}</p>
                  <span className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-teal-artist/25 bg-teal-artist/10 px-4 py-2 text-xs font-black uppercase tracking-[0.14em] text-teal-dark">
                    <FiMapPin /> Visit to Buy
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Catalog;
