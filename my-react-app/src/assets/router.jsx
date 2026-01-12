import Home from './home'
import About from './about'
import Services from './Services'
import Contact from './contact'
import Portfolio from './portfolio'
import Navbar from '../navbar'
import { Route, Routes } from 'react-router'

export const RouterComp = () => {
  return (
    <>
     <Navbar />
       <Routes>
         <Route path="/home" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/services" element={<Services />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/portfolio" element={<Portfolio />} />
       </Routes>

    </>
  )
}

export default RouterComp