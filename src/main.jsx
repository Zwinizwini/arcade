import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './page/App.jsx'
import Guessr from './page/Guessr.jsx'
import Image from './page/Image.jsx'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Banner from './composents/utils/Banner.jsx'
import { AnimatePresence } from 'framer-motion'


const AnimatedRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<App />}/>
        <Route path='/guess' element={<Guessr />}/>
        <Route path='/image-guess' element={<Image />}/>
      </Routes>
    </AnimatePresence>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Banner />
      <AnimatedRoutes/>
    </BrowserRouter>
  </StrictMode>,
)
