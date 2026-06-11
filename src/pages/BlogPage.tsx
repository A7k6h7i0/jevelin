import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SafeImage from '../components/SafeImage'
import Layout from '../components/Layout'
import SectionHeading from '../components/SectionHeading'
import AnimatedSection from '../components/AnimatedSection'
import { images } from '../data/images'

const posts = [
  { title: 'The team watchers', image: images.blog1, date: 'March 15, 2026', author: 'Admin', isNew: true, excerpt: 'Vivamus condimentum purus in lorem molestie fermentum. Nulla suscipit nibh eu ultricies pellentesque. Fusce consectetur velit eu tristique dapibus.' },
  { title: 'Creative day off', image: images.blog2, date: 'March 10, 2026', author: 'Admin', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ultrices diam lorem, sit amet ullamcorper elit vulputate posuere.' },
  { title: 'The smell of roses', image: images.blog3, date: 'March 5, 2026', author: 'Admin', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus ultrices diam lorem, sit amet ullamcorper elit vulputate posuere.' },
  { title: 'Discovering the space', image: images.blog4, date: 'February 28, 2026', author: 'Admin', isNew: true, excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit. Quisque a eleifend velit. Nullam pellentesque ligula aliquam.' },
  { title: 'The new reserch', image: images.blog5, date: 'February 20, 2026', author: 'Admin', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit. Quisque a eleifend velit.' },
  { title: 'New delivery system', image: images.blog6, date: 'February 12, 2026', author: 'Admin', excerpt: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In eu vulputate elit. Quisque a eleifend velit.' },
]

export default function BlogPage() {
  return (
    <Layout headerVariant="light">
      <section
        className="relative flex h-[50vh] min-h-[400px] items-center justify-center"
        style={{ backgroundImage: `url(${images.blogSection})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-black/55" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center text-white"
        >
          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-jevelin-coral uppercase">Welcome to blog</p>
          <h1 className="font-serif text-5xl font-bold md:text-6xl">Blog About Anything With Style!</h1>
        </motion.div>
      </section>

      <section className="page-section">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading label="Letter art" title="BLOG &amp; NEWS" />
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="grid gap-8 sm:grid-cols-2">
                {posts.map((post, i) => (
                  <AnimatedSection key={i} delay={(i % 2) * 0.1}>
                    <article className="group overflow-hidden bg-white shadow-sm">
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
                        <div className="mb-3 flex gap-4 text-[10px] tracking-widest text-jevelin-gray uppercase">
                          <span>{post.date}</span>
                          <span>{post.author}</span>
                        </div>
                        <h2 className="mb-3 font-serif text-xl font-bold transition-colors group-hover:text-jevelin-coral">
                          {post.title}
                        </h2>
                        <p className="mb-4 text-xs leading-relaxed text-jevelin-gray">{post.excerpt}</p>
                        <Link to="#" className="text-xs font-semibold tracking-widest text-jevelin-coral uppercase hover:underline">
                          Read More
                        </Link>
                      </div>
                    </article>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            <aside className="space-y-8">
              <AnimatedSection>
                <div className="bg-jevelin-light p-6">
                  <h3 className="mb-4 text-sm font-bold tracking-widest uppercase">Search</h3>
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full border border-gray-200 px-4 py-3 text-sm outline-none focus:border-jevelin-coral"
                  />
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.1}>
                <div className="bg-jevelin-light p-6">
                  <h3 className="mb-4 text-sm font-bold tracking-widest uppercase">Categories</h3>
                  <ul className="space-y-2 text-sm text-jevelin-gray">
                    {['Design', 'Technology', 'Lifestyle', 'Business', 'Creative'].map((cat) => (
                      <li key={cat}>
                        <a href="#" className="transition-colors hover:text-jevelin-coral">{cat}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
              <AnimatedSection delay={0.2}>
                <div className="bg-jevelin-light p-6">
                  <h3 className="mb-4 text-sm font-bold tracking-widest uppercase">Recent Posts</h3>
                  <ul className="space-y-4">
                    {posts.slice(0, 3).map((post) => (
                      <li key={post.title} className="flex gap-3">
                        <SafeImage src={post.image} alt={post.title} className="h-16 w-16 object-cover" width={100} height={100} />
                        <div>
                          <a href="#" className="text-xs font-semibold hover:text-jevelin-coral">{post.title}</a>
                          <p className="mt-1 text-[10px] text-jevelin-gray">{post.date}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedSection>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  )
}
