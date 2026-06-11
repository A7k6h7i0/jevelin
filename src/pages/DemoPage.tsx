import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, EffectFade } from 'swiper/modules'
import {
  IoCheckmarkCircle,
  IoChevronDown,
  IoPlay,
} from 'react-icons/io5'
import SafeImage from '../components/SafeImage'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import { images } from '../data/images'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'

const heroSlides = [
  {
    subtitle: 'Welcome to Jevelin',
    title: 'THE BEST RESULT FOR YOUR BUSINESS',
    desc: 'Discover & Create THE NEW HORIZON',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc viverra tempor rhoncus.',
    bg: images.heroBasic,
  },
  {
    subtitle: 'Theme Features',
    title: 'Greetings',
    desc: 'HELLO, WE ARE JEVELIN',
    text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec aliquet est et congue aliquet.',
    bg: images.corporateHero,
  },
]

const portfolioItems = [
  { title: 'Stack of bottles', image: images.portfolio1, categories: ['Commercial'] },
  { title: 'Brand in the bag', image: images.portfolio2, categories: ['Design'] },
  { title: 'Mock up of the web', image: images.portfolio3, categories: ['Life & Work'] },
  { title: 'Books and covers', image: images.portfolio4, categories: ['Commercial', 'Life & Work'] },
  { title: 'Creative workspace', image: images.portfolio5, categories: ['Design', 'Misc.'] },
  { title: 'Urban lifestyle', image: images.portfolio6, categories: ['Life & Work'] },
]

const portfolioFilters = ['All', 'Commercial', 'Design', 'Life & Work', 'Misc.']

const themeFeatures = [
  { title: 'Clean Design', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'Fully Responsive', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'Custumizable', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'Multy Purpose', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'Light & Fast theme', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'One Click Instal', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
  { title: 'Friendly Support', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin tincidunt justo non massa porta molestie.' },
]

const skills = [
  { name: 'Programming Skills', value: 75 },
  { name: 'Designing Skills', value: 85 },
  { name: 'Managing Skills', value: 90 },
]

const blogPosts = [
  { title: 'The team watchers', image: images.blog1, isNew: true, excerpt: 'Vivamus condimentum purus in lorem molestie fermentum. Nulla suscipit nibh eu ultricies pellentesque.' },
  { title: 'Creative day off', image: images.blog2, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ultrices diam lorem.' },
  { title: 'The smell of roses', image: images.blog3, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ultrices diam lorem.' },
  { title: 'Discovering the space', image: images.blog4, isNew: true, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit.' },
  { title: 'The new reserch', image: images.blog5, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit.' },
  { title: 'New delivery system', image: images.blog6, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit.' },
]

const pricingPlans = [
  { name: 'Starter Pack', price: 39, features: ['30 GB Clean Design', '1 Database', '20 Users', 'Multi Purpose', 'Light & Fast'] },
  { name: 'Medium Pack', price: 57, features: ['30 GB Clean Design', '1 Database', '20 Users', 'Multi Purpose', 'Light & Fast'], featured: true },
  { name: 'Large Pack', price: 99, features: ['30 GB Clean Design', '1 Database', '20 Users', 'Multi Purpose', 'Light & Fast'] },
]

function Counter({ end, label, suffix }: { end: number; label: string; suffix: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="font-serif text-5xl font-bold text-jevelin-coral md:text-6xl">
        {end}
      </div>
      <p className="mt-1 text-xs font-semibold tracking-widest text-jevelin-gray uppercase">{suffix}</p>
      <p className="text-sm font-medium">{label}</p>
    </motion.div>
  )
}

function SkillBar({ name, value }: { name: string; value: number }) {
  return (
    <div className="mb-6">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold">{name}</span>
        <span className="text-jevelin-coral">{value}%</span>
      </div>
      <div className="h-1.5 bg-gray-200">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-full bg-jevelin-coral"
        />
      </div>
    </div>
  )
}

export default function DemoPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredPortfolio = activeFilter === 'All'
    ? portfolioItems
    : portfolioItems.filter((item) => item.categories.includes(activeFilter))

  return (
    <Layout>
      {/* Hero Slider */}
      <section className="relative h-screen">
        <Swiper
          modules={[Autoplay, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 6000 }}
          pagination={{ clickable: true }}
          loop
          className="h-full"
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative flex h-full items-center justify-center">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${slide.bg})` }}
                />
                <div className="absolute inset-0 bg-black/45" />
                <div className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white">
                  <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-3 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="font-serif text-4xl font-bold md:text-6xl"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="mt-4 text-lg tracking-widest uppercase"
                  >
                    {slide.desc}
                  </motion.p>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mx-auto mt-6 max-w-xl text-sm text-white/70"
                  >
                    {slide.text}
                  </motion.p>
                  {i === 1 && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="btn-primary mt-8"
                    >
                      <IoPlay className="mr-1" /> Start A Tour
                    </motion.button>
                  )}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60"
        >
          <IoChevronDown size={28} />
        </motion.div>
      </section>

      {/* Three Features */}
      <section className="page-section">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
          {[
            { title: 'Easy to setup', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec aliquet est et congue aliquet.' },
            { title: 'Bundle of joy', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec aliquet est et congue aliquet.' },
            { title: 'Polished with care', desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec aliquet est et congue aliquet.' },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-jevelin-coral/10">
                  <IoCheckmarkCircle className="text-3xl text-jevelin-coral" />
                </div>
                <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-jevelin-gray">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Brand Story + Counters */}
      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimatedSection>
              <p className="section-label mb-3">Brand Since 1975</p>
              <h2 className="section-title mb-6">THE STORY ABOUT US</h2>
              <p className="text-sm leading-relaxed text-jevelin-gray">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc viverra tempor rhoncus.
                Integer iaculis augue metus, eget luctus ex tristique sed. Suspendisse egestas lacinia magna
                et rutrum. Nunc vel est vel augue mollis gravida. Aenean hendrerit felis a suscipit accumsan.
              </p>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <SafeImage src={images.aboutStory} alt="About us" className="w-full shadow-lg" />
            </AnimatedSection>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
            <Counter end={110} label="Making" suffix="Days" />
            <Counter end={28} label="Meetings" suffix="Team" />
            <Counter end={87} label="Cups" suffix="Tea" />
            <Counter end={784} label="Design" suffix="Perfected" />
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Our visual work" title="GALLERY &amp; PORTFOLIO" />
          <div className="mb-10 flex flex-wrap justify-center gap-2">
            {portfolioFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`cursor-pointer px-5 py-2 text-xs font-semibold tracking-widest uppercase transition-colors ${
                  activeFilter === filter
                    ? 'bg-jevelin-coral text-white'
                    : 'text-jevelin-gray hover:text-jevelin-dark'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPortfolio.map((item) => (
              <motion.div
                key={item.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative overflow-hidden"
              >
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  width={600}
                  height={450}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-jevelin-coral/0 transition-all duration-300 group-hover:bg-jevelin-coral/80">
                  <h3 className="translate-y-4 text-lg font-bold text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 translate-y-4 text-xs text-white/80 opacity-0 transition-all delay-75 duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    {item.categories.join(' · ')}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Theme Features Grid */}
      <section className="page-section bg-jevelin-dark text-white">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Theme main" title="Clean Design" light />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {themeFeatures.map((feat, i) => (
              <AnimatedSection key={i} delay={(i % 4) * 0.1}>
                <div className="border border-white/10 p-6 transition-colors hover:border-jevelin-coral/50">
                  <h3 className="mb-3 text-sm font-bold text-jevelin-coral">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-white/60">{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="page-section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <AnimatedSection>
            <p className="section-label mb-3">Skill list</p>
            <h2 className="section-title mb-6">CRAFTING THE VISION</h2>
            <p className="mb-8 text-sm leading-relaxed text-jevelin-gray">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc viverra tempor rhoncus.
              Integer iaculis augue metus, eget luctus ex tristique sed.
            </p>
            {skills.map((skill) => (
              <SkillBar key={skill.name} name={skill.name} value={skill.value} />
            ))}
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-2 gap-4">
              {[images.portfolio1, images.portfolio3, images.portfolio5, images.portfolio2].map((img, i) => (
                <SafeImage
                  key={i}
                  src={img}
                  alt={`Skill gallery ${i + 1}`}
                  className={`w-full object-cover shadow-md ${i % 2 === 1 ? 'mt-8' : ''}`}
                  width={400}
                  height={300}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog */}
      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Letter art" title="BLOG &amp; NEWS" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, i) => (
              <AnimatedSection key={i} delay={(i % 3) * 0.1}>
                <Link to="/blog" className="group block overflow-hidden bg-white shadow-sm">
                  <div className="relative overflow-hidden">
                    <SafeImage
                      src={post.image}
                      alt={post.title}
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      width={600}
                      height={400}
                    />
                    {post.isNew && (
                      <span className="absolute top-4 left-4 bg-jevelin-coral px-2 py-1 text-[10px] font-bold text-white uppercase">
                        New
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 font-serif text-lg font-bold transition-colors group-hover:text-jevelin-coral">
                      {post.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-jevelin-gray">{post.excerpt}</p>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Testimonial"
            title="CUSTOMER REVIEW"
            subtitle="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam rhoncus elit aliquam facilisis pharetra."
          />
          <div className="grid gap-8 md:grid-cols-2">
            {[
              { name: 'Johnatan Douge', role: 'Company Name / CEO', image: images.testimonial1, text: 'Aenean consectetur lacinia diam a tincidunt. Vivamus facilisis lacus non velit suscipit pellentesque.' },
              { name: 'Katey Gallardo', role: 'Company Name / CEO', image: images.testimonial2, text: 'Nam ac mauris nec mi lobortis sollicitudin sed at lacus. Fusce volutpat, dolor in suscipit pharetra.' },
            ].map((t, i) => (
              <AnimatedSection key={i} delay={i * 0.2}>
                <div className="flex flex-col items-center p-8 text-center md:flex-row md:text-left">
                  <SafeImage src={t.image} alt={t.name} className="mb-6 h-24 w-24 rounded-full object-cover md:mb-0 md:mr-8" width={200} height={200} />
                  <div>
                    <p className="mb-4 text-sm leading-relaxed text-jevelin-gray italic">&ldquo;{t.text}&rdquo;</p>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-xs text-jevelin-coral">{t.role}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Price list" title="WE OFFER" />
          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div
                  className={`relative bg-white p-8 text-center shadow-sm transition-transform hover:-translate-y-2 ${
                    plan.featured ? 'ring-2 ring-jevelin-coral' : ''
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-jevelin-coral px-4 py-1 text-[10px] font-bold text-white uppercase">
                      Popular
                    </span>
                  )}
                  <h3 className="mb-4 font-serif text-xl font-bold">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="font-serif text-5xl font-bold text-jevelin-coral">${plan.price}</span>
                    <span className="text-sm text-jevelin-gray"> / Month</span>
                  </div>
                  <ul className="mb-8 space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center justify-center gap-2 text-xs text-jevelin-gray">
                        <IoCheckmarkCircle className="text-jevelin-coral" /> {f}
                      </li>
                    ))}
                  </ul>
                  <button className="btn-primary w-full justify-center">Buy Offer</button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive Devices */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <SectionHeading label="Dots for results" title="BRING OUT THE DETAILS" />
          <AnimatedSection>
            <SafeImage src={images.devices} alt="Responsive devices" className="mx-auto max-w-4xl" width={1200} height={600} />
          </AnimatedSection>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {['Laptop responsive design', 'Smart phone responsive design', 'Tablet responsive design'].map((text, i) => (
              <p key={i} className="text-sm text-jevelin-gray">{text}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Social Feeds */}
      <section className="grid md:grid-cols-3">
        {[
          { label: 'TWITTER', bg: images.socialTwitter },
          { label: 'FACEBOOK', bg: images.socialFacebook },
          { label: 'YOUTUBE', bg: images.socialYoutube },
        ].map((social, i) => (
          <div key={i} className="group relative h-64 overflow-hidden">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${social.bg})` }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 transition-colors group-hover:bg-jevelin-coral/70">
              <p className="text-xs tracking-widest text-white/70 uppercase">Find us on</p>
              <h3 className="font-serif text-2xl font-bold text-white">{social.label}</h3>
            </div>
          </div>
        ))}
      </section>
    </Layout>
  )
}
