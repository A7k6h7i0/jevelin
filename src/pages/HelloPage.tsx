import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import {
  IoRocketOutline,
  IoLayersOutline,
  IoColorPaletteOutline,
  IoCartOutline,
  IoDocumentTextOutline,
  IoSettingsOutline,
  IoGlobeOutline,
  IoSearchOutline,
  IoRefreshOutline,
  IoInfiniteOutline,
  IoChatbubblesOutline,
  IoChevronDown,
  IoAdd,
  IoRemove,
} from 'react-icons/io5'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import SafeImage from '../components/SafeImage'
import { demos } from '../data/demos'
import { images } from '../data/images'
import 'swiper/css'
import 'swiper/css/pagination'

const features = [
  { icon: IoRocketOutline, title: 'Frontend Page Builder', desc: 'Build your website visually with WPBakery Page Builder' },
  { icon: IoLayersOutline, title: 'Versatile Slider Builder', desc: 'Build pro-level slides with the Slider Revolution plugin' },
  { icon: IoCartOutline, title: 'Powerful Shop Engine', desc: 'Create your shop and make the most of WooCommerce' },
  { icon: IoDocumentTextOutline, title: 'Handcrafted Demo Pages', desc: 'Choose one of 40+ custom made demos for your website' },
  { icon: IoSettingsOutline, title: 'Advanced Theme Options', desc: 'Manage your site with simple, yet advanced option panel' },
  { icon: IoColorPaletteOutline, title: 'Gutenberg Ready', desc: 'Supported and optimized for enhanced experience' },
  { icon: IoGlobeOutline, title: 'One-Click Import', desc: 'Import demo content to have your website running in no time' },
  { icon: IoSearchOutline, title: 'Translation Ready', desc: 'Translate your site in multiple languages with ease' },
  { icon: IoRefreshOutline, title: 'SEO Optimized', desc: 'Created with best SEO practices to achieve better rankings' },
  { icon: IoInfiniteOutline, title: 'Regular Updates', desc: 'Enjoy free and regular updates with your purchase' },
  { icon: IoRocketOutline, title: 'Lifetime Use', desc: 'Buy once and use it forever with no additional cost' },
  { icon: IoChatbubblesOutline, title: 'Friendly Support', desc: 'Need help? Visit our support forum to find answers' },
]

const faqs = [
  { q: 'Will all images be included after theme demo installation?', a: 'Yes, unlike other themes, you will get all images you can see in our demo.' },
  { q: 'Is Jevelin theme installation easy?', a: 'Yes, we have one-click demo installation feature, therefore installation is very easy.' },
  { q: 'Can I change demo page layouts like delete sections or add new ones?', a: 'Yes, we use drag and drop page builder, therefore you can add, edit, duplicate or remove any section or element you want.' },
  { q: 'Slider Revolution integrated and will I be able to use it for free?', a: 'Yes, you will be able to install and use it for free.' },
  { q: 'How many plugins will Jevelin have?', a: 'Only one required – Unyson framework. As well as additional plugins – WooCommerce and Slider Revolution.' },
  { q: 'After Jevelin purchase, will I have all the demos and its pages?', a: 'Yes, you will be able to install any of our demos and will have all our pages.' },
  { q: 'Can I mix up different demos?', a: 'Yes, you can install any demo that you want, and then import other demo homepage content.' },
  { q: 'Is Jevelin multi language ready?', a: 'Yes, you can use free plugin like Polylang or paid like WPML to translate it in multiple languages.' },
]

const galleryTabs = ['Layouts', 'Function', 'Design']

export default function HelloPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  return (
    <Layout>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${images.heroHello})` }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center text-white"
        >
          <p className="mb-4 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase">
            Now better than ever
          </p>
          <h1 className="font-serif text-4xl leading-tight font-bold md:text-6xl lg:text-7xl">
            Create beautiful websites easy, fast &amp; without hustle!
          </h1>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#demos" className="btn-primary">Explore Demos</a>
            <Link to="/demo" className="btn-outline">Live Preview</Link>
          </div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60"
        >
          <IoChevronDown size={28} />
        </motion.div>
      </section>

      {/* Quick Features Strip */}
      <section className="page-section border-b border-gray-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:grid-cols-2 md:grid-cols-3 md:gap-16">
          {[
            { num: '01', title: 'One click install', desc: 'One click is all you need to start using demo that you like!' },
            { num: '02', title: 'Perfect plugin set', desc: 'Woo commerce, WP bakery, Slider Revolution you name it!' },
            { num: '03', title: 'Live drag & drop builder!', desc: 'With over 100+ pre build element aimed to maximum efficiency' },
          ].map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="text-center">
                <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-jevelin-coral/15 font-serif text-lg font-bold text-jevelin-coral">
                  {item.num}
                </span>
                <h3 className="mb-3 text-base font-bold md:text-lg">{item.title}</h3>
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-jevelin-gray">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* 40+ Demos Grid */}
      <section id="demos" className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Demos" title="40+ multi-purpose demos" />
          <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {demos.map((demo, i) => (
              <motion.div
                key={demo.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 8) * 0.05, duration: 0.5 }}
              >
                <Link to={demo.path} className="group relative block overflow-hidden">
                  <SafeImage
                    src={demo.image}
                    alt={demo.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    width={500}
                    height={375}
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div>
                      {demo.isNew && (
                        <span className="mb-1 inline-block rounded bg-jevelin-coral px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                          New
                        </span>
                      )}
                      <h3 className="text-sm font-semibold text-white">{demo.name}</h3>
                    </div>
                  </div>
                  <div className="absolute right-0 bottom-0 left-0 bg-white/95 px-4 py-3 transition-transform duration-300 group-hover:translate-y-full">
                    <h3 className="text-sm font-semibold">{demo.name}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="mt-16 text-center">
            <a
              href="https://themeforest.net/item/jevelin-multipurpose-premium-responsive-wordpress-theme/14728833"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Buy All For $59
            </a>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Key features"
            title="Valuable features for best experiance"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {features.map((feat, i) => (
              <AnimatedSection key={i} delay={(i % 4) * 0.1}>
                <div className="group p-6 text-center transition-colors hover:bg-jevelin-light">
                  <feat.icon className="mx-auto mb-4 text-3xl text-jevelin-coral transition-transform group-hover:scale-110" />
                  <h3 className="mb-2 text-sm font-bold">{feat.title}</h3>
                  <p className="text-xs leading-relaxed text-jevelin-gray">{feat.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Modular Builder */}
      <section className="page-section relative overflow-hidden">
        <div
          className="parallax-bg absolute inset-0"
          style={{ backgroundImage: `url(${images.builder})` }}
        />
        <div className="absolute inset-0 bg-jevelin-dark/85" />
        <div className="relative z-10 mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Modular builder"
            title="Powerful WP Bakery Builder with pre-build elements"
            subtitle="Now you can build websites mutch easear with WP Bakery live drag & drop builder and 100+ pre build templates!"
            light
          />
        </div>
      </section>

      {/* Yellow Pencil Editor */}
      <section className="page-section">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <AnimatedSection>
            <SafeImage src={images.yellowPencil} alt="Yellow pencil editor" className="w-full shadow-xl" />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="section-label mb-3">Yellow pencil editor</p>
            <h2 className="section-title mb-6">Edit any element with ease</h2>
            <p className="mb-4 text-sm leading-relaxed text-jevelin-gray">
              Custumize pre-build content quick and easy with new element editor – Yelow pencil.
            </p>
            <p className="text-sm leading-relaxed text-jevelin-gray">
              No need to code. Edit fonts, colors, sizes and more in matter of minutes!
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog Section */}
      <section className="page-section relative overflow-hidden">
        <div
          className="parallax-bg absolute inset-0"
          style={{ backgroundImage: `url(${images.blogSection})` }}
        />
        <div className="absolute inset-0 bg-jevelin-dark/80" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
          <SectionHeading
            label="Welcome to blog"
            title="Blog About Anything With Style!"
            subtitle="With predesign templates and many blog posts styles you can create blogging websites or integrate post shortcodes in to your Jevelin based website."
            light
          />
          <Link to="/blog" className="btn-primary">Check out demos</Link>
        </div>
      </section>

      {/* Visual Gallery Tabs */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Visual gallery" title="Create eye catching portfolio scenery" />
          <div className="mb-10 flex justify-center gap-2">
            {galleryTabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`cursor-pointer px-6 py-2 text-xs font-semibold tracking-widest uppercase transition-colors ${
                  activeTab === i
                    ? 'bg-jevelin-coral text-white'
                    : 'bg-jevelin-light text-jevelin-gray hover:text-jevelin-dark'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <AnimatedSection>
            <SafeImage src={images.gallerySection} alt="Gallery showcase" className="w-full shadow-lg" />
          </AnimatedSection>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-jevelin-gray">
            {activeTab === 0 && 'Beautiful pre-designed post and grid layouts will let you create content in eye-catching way for your readers to enjoy! And yes, of course it\'s all responsive.'}
            {activeTab === 1 && 'Theme blog is packed with amazing features like - Amp ready posts, ad banner placeholders, advanced page settings, social sharing and much more useful goodies.'}
            {activeTab === 2 && 'Want to go vintage, new age or maybe metro style? Theme is customization to suit any style you want to achieve. Make it your own or go with the flow.'}
          </p>
        </div>
      </section>

      {/* Header Variations */}
      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Unlimited variations"
            title="Build or choose one of pre-built header layouts"
            subtitle="Jevelin offers 10+ pre made headers with coutles options but if there is a need for something special, you can always create your own vison with Jevelin header builder!"
          />
          <AnimatedSection>
            <SafeImage src={images.headerVariations} alt="Header variations" className="w-full" />
          </AnimatedSection>
        </div>
      </section>

      {/* Testimonials */}
      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            label="Our Fantastic Envato Customers"
            title="Trusted by over 11k+ custumers and counting"
          />
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            autoplay={{ delay: 5000 }}
            pagination={{ clickable: true }}
            breakpoints={{ 768: { slidesPerView: 2 } }}
            className="pb-12"
          >
            {[
              {
                text: 'I always seem to come back to Jevelin for building clients\' websites. It is so easy to customize, and the theme options is the best out there. Nice work Shufflehound, you all are my favorites!',
                name: 'mtlewis25',
                role: 'Themeforest customer',
                image: images.customer1,
              },
              {
                text: 'Great theme! The built in templates for content areas are amazing and make designing new pages a breeze. I highly recommend this theme.',
                name: 'urbansouljah12',
                role: 'Themeforest customer',
                image: images.customer2,
              },
            ].map((t, i) => (
              <SwiperSlide key={i}>
                <div className="flex flex-col items-center p-8 text-center md:flex-row md:text-left">
                  <SafeImage
                    src={t.image}
                    alt={t.name}
                    className="mb-6 h-20 w-20 rounded-full object-cover md:mb-0 md:mr-8"
                    width={200}
                    height={200}
                  />
                  <div>
                    <p className="mb-4 text-sm leading-relaxed text-jevelin-gray italic">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <h4 className="font-bold">{t.name}</h4>
                    <p className="text-xs text-jevelin-coral">{t.role}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* FAQ */}
      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading label="Popular Q&A" title="Most common Questions" />
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div key={i} className="overflow-hidden bg-white">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between px-6 py-4 text-left"
                >
                  <span className="pr-4 text-sm font-semibold">{faq.q}</span>
                  {openFaq === i ? (
                    <IoRemove className="shrink-0 text-jevelin-coral" />
                  ) : (
                    <IoAdd className="shrink-0 text-jevelin-coral" />
                  )}
                </button>
                <motion.div
                  initial={false}
                  animate={{ height: openFaq === i ? 'auto' : 0, opacity: openFaq === i ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-sm leading-relaxed text-jevelin-gray">{faq.a}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Purchase CTA */}
      <section className="page-section relative overflow-hidden">
        <div
          className="parallax-bg absolute inset-0"
          style={{ backgroundImage: `url(${images.purchaseBg})` }}
        />
        <div className="absolute inset-0 bg-jevelin-coral/90" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="mb-3 text-xs font-semibold tracking-[0.2em] uppercase">Purchase theme on Themeforest.net</p>
            <h2 className="font-serif text-4xl font-bold md:text-5xl">
              Start creating your amazing website today!
            </h2>
            <a
              href="https://themeforest.net/item/jevelin-multipurpose-premium-responsive-wordpress-theme/14728833"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-8"
            >
              Buy Jevelin $59
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  )
}
