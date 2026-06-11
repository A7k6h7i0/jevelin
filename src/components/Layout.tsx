import type { ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import DemoViewer from './DemoViewer'

interface LayoutProps {
  children: ReactNode
  headerVariant?: 'light' | 'dark' | 'transparent'
  showDemoViewer?: boolean
}

export default function Layout({
  children,
  headerVariant = 'transparent',
  showDemoViewer = true,
}: LayoutProps) {
  return (
    <>
      <Header variant={headerVariant} />
      <main>{children}</main>
      <Footer />
      {showDemoViewer && <DemoViewer />}
    </>
  )
}
