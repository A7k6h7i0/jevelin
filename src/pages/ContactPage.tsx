import { useState } from 'react'
import { motion } from 'framer-motion'
import { IoMail, IoCall, IoLocation, IoSend } from 'react-icons/io5'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import { images } from '../data/images'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <Layout headerVariant="light">
      <section
        className="relative flex h-[50vh] min-h-[400px] items-center justify-center"
        style={{ backgroundImage: `url(${images.contactBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase">Get In Touch</p>
          <h1 className="font-serif text-5xl font-bold md:text-6xl">Contact Us</h1>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Contact" title="We'd Love To Hear From You" />
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="space-y-8">
              {[
                { icon: IoLocation, title: 'Address', text: '123 Theme Street, Design City, DC 10001' },
                { icon: IoCall, title: 'Phone', text: '+1 (555) 123-4567' },
                { icon: IoMail, title: 'Email', text: 'support@shufflehound.com' },
              ].map((info, i) => (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-jevelin-coral/10">
                      <info.icon className="text-xl text-jevelin-coral" />
                    </div>
                    <div>
                      <h3 className="mb-1 text-sm font-bold">{info.title}</h3>
                      <p className="text-sm text-jevelin-gray">{info.text}</p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={0.2} className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-jevelin-light p-8">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold tracking-widest uppercase">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-jevelin-coral"
                    />
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold tracking-widest uppercase">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-jevelin-coral"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <label className="mb-2 block text-xs font-semibold tracking-widest uppercase">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-jevelin-coral"
                  />
                </div>
                <div className="mt-6">
                  <label className="mb-2 block text-xs font-semibold tracking-widest uppercase">Message</label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-none border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-jevelin-coral"
                  />
                </div>
                <button type="submit" className="btn-primary mt-6">
                  <IoSend /> Send Message
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <section className="h-96 bg-gray-200">
        <iframe
          title="Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2412648750455!2d-73.98823492346698!3d40.75889497132681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1718123456789!5m2!1sen!2sus"
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </Layout>
  )
}
