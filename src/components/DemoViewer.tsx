import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { IoClose, IoGridOutline } from 'react-icons/io5'
import SafeImage from './SafeImage'
import { featuredDemos } from '../data/demos'

export default function DemoViewer() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed right-0 top-1/2 z-50 flex -translate-y-1/2 cursor-pointer flex-col items-center gap-1 bg-jevelin-coral px-3 py-4 text-white shadow-lg transition-colors hover:bg-jevelin-coral-dark"
        aria-label="Open demo viewer"
      >
        <IoGridOutline size={20} />
        <span className="text-[10px] font-semibold tracking-widest uppercase [writing-mode:vertical-lr]">
          Demos
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60"
              onClick={() => setOpen(false)}
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 z-50 flex h-full w-full max-w-sm flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <div>
                  <h3 className="text-lg font-bold">Demos</h3>
                  <p className="text-xs text-jevelin-gray">Choose one of our premium made demos</p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="cursor-pointer text-jevelin-gray transition-colors hover:text-jevelin-dark"
                  aria-label="Close demo viewer"
                >
                  <IoClose size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                <div className="space-y-3">
                  {featuredDemos.map((demo) => (
                    <Link
                      key={demo.name}
                      to={demo.path}
                      onClick={() => setOpen(false)}
                      className="group relative block overflow-hidden"
                    >
                      <SafeImage
                        src={demo.image}
                        alt={demo.name}
                        className="h-28 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        width={400}
                        height={200}
                      />
                      <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-3">
                        <span className="text-sm font-semibold text-white">
                          {demo.isNew && (
                            <span className="mr-2 rounded bg-jevelin-coral px-1.5 py-0.5 text-[10px] uppercase">
                              new
                            </span>
                          )}
                          {demo.name}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border-t border-gray-100 p-4">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className="btn-primary w-full justify-center"
                >
                  View All Demos
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
