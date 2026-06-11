import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { IoMenu, IoClose, IoCartOutline } from 'react-icons/io5'
import clsx from 'clsx'

interface NavItem {
  label: string
  path: string
}

const navItems: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Demo', path: '/demo' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
]

interface HeaderProps {
  variant?: 'light' | 'dark' | 'transparent'
}

export default function Header({ variant = 'transparent' }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const isSolid = scrolled || variant === 'dark' || variant === 'light'

  return (
    <header
      className={clsx(
        'fixed top-0 right-0 left-0 z-40 transition-all duration-300',
        isSolid ? 'bg-white py-3 shadow-sm' : 'bg-transparent py-5',
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <span
            className={clsx(
              'font-serif text-2xl font-bold tracking-wide transition-colors',
              isSolid ? 'text-jevelin-dark' : 'text-white',
            )}
          >
            Jevelin
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                'text-xs font-semibold tracking-widest uppercase transition-colors',
                location.pathname === item.path
                  ? 'text-jevelin-coral'
                  : isSolid
                    ? 'text-jevelin-dark hover:text-jevelin-coral'
                    : 'text-white/90 hover:text-white',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button
            className={clsx(
              'hidden cursor-pointer transition-colors sm:block',
              isSolid ? 'text-jevelin-dark hover:text-jevelin-coral' : 'text-white hover:text-jevelin-coral',
            )}
            aria-label="Cart"
          >
            <IoCartOutline size={22} />
          </button>
          <a
            href="https://themeforest.net/item/jevelin-multipurpose-premium-responsive-wordpress-theme/14728833"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden text-xs sm:inline-flex"
          >
            Buy Now $59
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={clsx(
              'cursor-pointer lg:hidden',
              isSolid ? 'text-jevelin-dark' : 'text-white',
            )}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <IoClose size={26} /> : <IoMenu size={26} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-gray-100 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={clsx(
                    'py-3 text-sm font-semibold tracking-widest uppercase',
                    location.pathname === item.path ? 'text-jevelin-coral' : 'text-jevelin-dark',
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="https://themeforest.net/item/jevelin-multipurpose-premium-responsive-wordpress-theme/14728833"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-3 justify-center"
              >
                Buy Now $59
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
