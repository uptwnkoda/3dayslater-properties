import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { StickyCallBar } from '@/components/ui/StickyCallBar'
import { SchemaMarkup } from '@/components/seo/SchemaMarkup'

export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SchemaMarkup type="LocalBusiness" />
      <Navbar />
      <main className="flex-1 pt-16 lg:pt-20">
        <Outlet />
      </main>
      <Footer />
      <StickyCallBar />
    </div>
  )
}
