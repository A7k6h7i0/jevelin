import { demoImages } from './images'

export interface Demo {
  name: string
  image: string
  isNew?: boolean
  path: string
}

export const demos: Demo[] = [
  { name: 'Burger Shop', image: demoImages.burger, isNew: true, path: '/demo' },
  { name: 'Business', image: demoImages.business, path: '/demo' },
  { name: 'Startup Clean', image: demoImages.startupClean, isNew: true, path: '/demo' },
  { name: 'Startup Creative', image: demoImages.startupCreative, path: '/demo' },
  { name: 'Creative Agency', image: demoImages.creativeAgency, isNew: true, path: '/demo' },
  { name: 'Minimal Furniture Shop', image: demoImages.furniture, isNew: true, path: '/demo' },
  { name: 'Medical', image: demoImages.medical, path: '/demo' },
  { name: 'Mobile App 2', image: demoImages.mobileApp2, isNew: true, path: '/demo' },
  { name: 'Education', image: demoImages.education, path: '/demo' },
  { name: 'Single Product', image: demoImages.singleProduct, isNew: true, path: '/demo' },
  { name: 'Portfolio Freelance', image: demoImages.portfolioFreelance, path: '/portfolio' },
  { name: 'Corporate Accounting', image: demoImages.corporateAccounting, isNew: true, path: '/demo' },
  { name: 'Mobile App', image: demoImages.mobileApp, path: '/demo' },
  { name: 'Portfolio Minimalistic', image: demoImages.portfolioMinimal, isNew: true, path: '/portfolio' },
  { name: 'Architect', image: demoImages.architect, isNew: true, path: '/demo' },
  { name: 'Portfolio Full-Width', image: demoImages.portfolioFullwidth, isNew: true, path: '/portfolio' },
  { name: 'Personal Blog', image: demoImages.personalBlog, path: '/blog' },
  { name: 'Fashion eCommerce', image: demoImages.fashion, path: '/demo' },
  { name: 'Finance', image: demoImages.finance, path: '/demo' },
  { name: 'Digital Media Agency', image: demoImages.digitalMedia, path: '/demo' },
  { name: 'Startup', image: demoImages.startup, path: '/demo' },
  { name: 'Corporate', image: demoImages.corporate, path: '/demo' },
  { name: 'Portfolio', image: demoImages.portfolio, path: '/portfolio' },
  { name: 'Blog + Sidebar', image: demoImages.blogSidebar, path: '/blog' },
  { name: 'Blog - Side to Side', image: demoImages.blogSideToSide, path: '/blog' },
  { name: 'Construction', image: demoImages.construction, path: '/demo' },
  { name: 'Blog - Full', image: demoImages.blogFull, path: '/blog' },
  { name: 'Creative', image: demoImages.creative, path: '/demo' },
  { name: 'Shop', image: demoImages.shop, path: '/demo' },
  { name: 'Autospot', image: demoImages.autospot, path: '/demo' },
  { name: 'Portfolio + Side Header', image: demoImages.portfolioSideHeader, path: '/portfolio' },
  { name: 'Landing', image: demoImages.landing, path: '/demo' },
  { name: 'Landing 2', image: demoImages.landing2, path: '/demo' },
  { name: 'Fitness', image: demoImages.fitness, path: '/demo' },
  { name: 'Coming Soon - Side by Side', image: demoImages.comingSoonSide, path: '/demo' },
  { name: 'Coming Soon', image: demoImages.comingSoon, path: '/demo' },
  { name: 'Photography', image: demoImages.photography, path: '/portfolio' },
  { name: 'Nature', image: demoImages.nature, path: '/demo' },
  { name: 'Wedding', image: demoImages.wedding, path: '/demo' },
  { name: 'Basic/Classic', image: demoImages.basic, path: '/demo' },
  { name: 'Boxed', image: demoImages.boxed, path: '/demo' },
  { name: 'Event', image: demoImages.event, path: '/demo' },
  { name: 'Foodie', image: demoImages.foodie, path: '/demo' },
  { name: 'Beauty', image: demoImages.beauty, path: '/demo' },
  { name: 'Crypto', image: demoImages.crypto, path: '/demo' },
]

export const featuredDemos = demos.filter((d) => d.isNew).slice(0, 5)
