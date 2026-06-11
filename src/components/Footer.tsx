import { Link } from 'react-router-dom'
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'

export default function Footer() {
  return (
    <footer className="bg-jevelin-dark text-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-serif text-2xl font-bold">Jevelin</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Multi-purpose responsive WordPress theme with 40+ handcrafted demos.
              Build beautiful websites easy, fast & without hustle.
            </p>
            <div className="mt-6 flex gap-3">
              {[FaFacebookF, FaTwitter, FaInstagram, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center border border-white/20 text-sm transition-colors hover:border-jevelin-coral hover:bg-jevelin-coral"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-widest uppercase text-jevelin-coral">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {['Home', 'Demo', 'Portfolio', 'Blog', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <Link
                    to={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                    className="transition-colors hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-widest uppercase text-jevelin-coral">
              Features
            </h4>
            <ul className="space-y-2 text-sm text-white/60">
              {[
                'Page Builder',
                'Slider Revolution',
                'WooCommerce',
                'One-Click Import',
                'SEO Optimized',
                'Translation Ready',
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="transition-colors hover:text-white">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold tracking-widest uppercase text-jevelin-coral">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li>Shufflehound Themes</li>
              <li>support@shufflehound.com</li>
              <li>ThemeForest Author</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Jevelin WordPress Theme. All rights reserved.</p>
          <p>
            React replica built with Vite, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  )
}
