import { motion } from 'framer-motion'
import { IoCheckmarkCircle } from 'react-icons/io5'
import SafeImage from '../components/SafeImage'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import { images } from '../data/images'

const team = [
  { name: 'Alex Photon', role: 'Creative Director', image: images.testimonial1 },
  { name: 'Katey Gallardo', role: 'Lead Designer', image: images.testimonial2 },
  { name: 'Johnatan Douge', role: 'Developer', image: images.customer1 },
  { name: 'Sarah Mitchell', role: 'Project Manager', image: images.customer2 },
]

export default function AboutPage() {
  return (
    <Layout headerVariant="light">
      <section
        className="relative flex h-[50vh] min-h-[400px] items-center justify-center"
        style={{ backgroundImage: `url(${images.aboutStory})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase">About Us</p>
          <h1 className="font-serif text-5xl font-bold md:text-6xl">THE STORY ABOUT US</h1>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <AnimatedSection>
            <p className="section-label mb-3">Brand Since 1975</p>
            <h2 className="section-title mb-6">We Create Beautiful Digital Experiences</h2>
            <p className="mb-4 text-sm leading-relaxed text-jevelin-gray">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc viverra tempor rhoncus.
              Integer iaculis augue metus, eget luctus ex tristique sed. Suspendisse egestas lacinia magna
              et rutrum. Nunc vel est vel augue mollis gravida.
            </p>
            <p className="text-sm leading-relaxed text-jevelin-gray">
              Aenean hendrerit felis a suscipit accumsan. Pellentesque mi metus, condimentum quis maximus eu,
              ornare dapibus elit. Sed sit amet tellus in lacus euismod efficitur.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <img src={images.aboutStory} alt="About us" className="w-full shadow-xl" loading="lazy" />
          </AnimatedSection>
        </div>
      </section>

      <section className="page-section bg-jevelin-light">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Our Values" title="What We Stand For" />
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { title: 'Innovation', desc: 'We push boundaries to create cutting-edge digital solutions that stand out.' },
              { title: 'Quality', desc: 'Every pixel, every line of code is crafted with meticulous attention to detail.' },
              { title: 'Partnership', desc: 'We work closely with our clients to bring their vision to life.' },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="bg-white p-8 text-center shadow-sm">
                  <IoCheckmarkCircle className="mx-auto mb-4 text-4xl text-jevelin-coral" />
                  <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-jevelin-gray">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Our Team" title="Meet The Creative Minds" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((member, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="group text-center">
                  <div className="relative mb-4 overflow-hidden">
                    <SafeImage
                      src={member.image}
                      alt={member.name}
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      width={400}
                      height={400}
                    />
                    <div className="absolute inset-0 bg-jevelin-coral/0 transition-colors duration-300 group-hover:bg-jevelin-coral/20" />
                  </div>
                  <h3 className="font-bold">{member.name}</h3>
                  <p className="text-xs text-jevelin-coral">{member.role}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section relative overflow-hidden">
        <div
          className="parallax-bg absolute inset-0"
          style={{ backgroundImage: `url(${images.corporateHero})` }}
        />
        <div className="absolute inset-0 bg-jevelin-dark/80" />
        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center text-white">
          <AnimatedSection>
            <h2 className="font-serif text-4xl font-bold">Ready to Start Your Project?</h2>
            <p className="mt-4 text-sm text-white/70">
              Let&apos;s work together to create something amazing.
            </p>
            <a href="/contact" className="btn-primary mt-8">Get In Touch</a>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  )
}
