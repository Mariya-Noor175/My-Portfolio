// export default function Home() {
//   return <h1>Home Page</h1>
// }
import React from 'react'
import Hero from '../components/hero'
import About from '../components/About'
import { div } from 'framer-motion/client'
import Skills from '../components/Skills'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
export default function Home() {
  return (
    // <div className="pt-24 min-h-screen bg-[#0f172a] text-white flex items-center justify-center">
    //   <h1 className="text-4xl">Welcome to </h1>
   <div>
      <Hero/>
      <About/>
      <Skills/>
      <Projects/>
      <Contact/>
    // </div>
  )
}





