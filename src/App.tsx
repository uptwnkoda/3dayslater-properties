import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { Home } from '@/pages/Home'
import { SellYourHouse } from '@/pages/SellYourHouse'
import { AvoidForeclosure } from '@/pages/AvoidForeclosure'
import { About } from '@/pages/About'
import { Contact } from '@/pages/Contact'
import { GTMScript } from '@/components/seo/GTMPlaceholder'

export default function App() {
  return (
    <BrowserRouter>
      <GTMScript />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sell-your-house" element={<SellYourHouse />} />
          <Route path="/avoid-foreclosure" element={<AvoidForeclosure />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
