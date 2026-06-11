import { useState } from 'react'
import { motion } from 'framer-motion'
import SafeImage from '../components/SafeImage'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import { images } from '../data/images'

const items = [
  { title: 'Stack of bottles', image: images.portfolio1, category: 'Commercial' },
  { title: 'Brand in the bag', image: images.portfolio2, category: 'Design' },
  { title: 'Mock up of the web', image: images.portfolio3, category: 'Life & Work' },
  { title: 'Books and covers', image: images.portfolio4, category: 'Commercial' },
  { title: 'Creative workspace', image: images.portfolio5, category: 'Design' },
  { title: 'Urban lifestyle', image: images.portfolio6, category: 'Life & Work' },
  { title: 'Architecture study', image: images.portfolio1, category: 'Misc.' },
  { title: 'Product showcase', image: images.portfolio2, category: 'Commercial' },
  { title: 'Digital art piece', image: images.portfolio3, category: 'Design' },
]

const filters = ['All', 'Commercial', 'Design', 'Life & Work', 'Misc.']

export default function PortfolioPage() {
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? items : items.filter((i) => i.category === active)

  return (
    <Layout headerVariant="light">
      <section
        className="relative flex h-[50vh] min-h-[400px] items-center justify-center"
        style={{ backgroundImage: `url(${images.portfolio3})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase">Portfolio</p>
          <h1 className="font-serif text-5xl font-bold md:text-6xl">Our Visual Work</h1>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Gallery" title="GALLERY &amp; PORTFOLIO" />
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`cursor-pointer px-5 py-2 text-xs font-semibold tracking-widest uppercase transition-colors ${
                  active === f ? 'bg-jevelin-coral text-white' : 'text-jevelin-gray hover:text-jevelin-dark'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <AnimatedSection key={item.title + i} delay={(i % 3) * 0.1}>
                <div className="group relative overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={600}
                    height={450}
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-jevelin-coral/0 transition-all duration-300 group-hover:bg-jevelin-coral/85">
                    <h3 className="translate-y-4 text-lg font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/80 opacity-0 transition-all duration-300 group-hover:opacity-100">
                      {item.category}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
