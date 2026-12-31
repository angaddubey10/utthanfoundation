import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Programs from './components/Programs'
import CoreValues from './components/CoreValues'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ProgrammePage from './components/ProgrammePage'
import ProgrammeDirectory from './components/ProgrammeDirectory'
import CareersPage from './components/CareersPage'
import { careerHref, careersPath, careersRoles } from './data/careers'
import { directoryPath, programmeHref, programmes, programmesPath } from './data/programmes'
import './App.css'

function App() {
  const mainRef = useRef<HTMLElement>(null)
  const path = directoryPath(window.location.pathname)
  const isHome = path === '/'
  const isDirectory = path === programmesPath
  const careerRole = careersRoles.find((role) => careerHref(role.slug) === path)
  const isCareers = path === careersPath || Boolean(careerRole)
  const programme = programmes.find((item) => programmeHref(item.slug) === path)

  useEffect(() => {
    if (!isHome) return
    const followHash = () => {
      const { hash } = window.location
      if (/^#\/programmes(?:\/|$)/.test(hash)) {
        const slug = hash.slice('#/programmes'.length).replace(/^\/|\/$/g, '')
        const match = programmes.find((item) => item.slug === slug || item.previousSlug === slug)
        const destination = !slug ? programmesPath : match ? programmeHref(match.slug) : '/404.html'
        window.location.replace(destination + window.location.search)
        return
      }
      const target = document.getElementById(hash.slice(1))
      target?.scrollIntoView()
      target?.focus({ preventScroll: true })
    }
    followHash()
    window.addEventListener('hashchange', followHash)
    return () => window.removeEventListener('hashchange', followHash)
  }, [isHome])

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={(event) => {
        event.preventDefault()
        mainRef.current?.focus({ preventScroll: true })
        mainRef.current?.scrollIntoView()
      }}>Skip to content</a>
      <Navbar isDirectory={isDirectory} careersCurrent={isCareers ? careerRole ? 'true' : 'page' : undefined} />
      <main id="main-content" ref={mainRef} tabIndex={-1}>
        {isHome ? (
          <>
            <Hero />
            <About />
            <Programs />
            <CoreValues />
            <Contact />
          </>
        ) : isCareers ? <CareersPage role={careerRole} /> : isDirectory ? <ProgrammeDirectory /> : programme ? <ProgrammePage programme={programme} /> : (
          <div className="programme-page programme-container">
            <h1>Page not found</h1>
            <p>This link is not available. <a href={programmesPath}>Explore our programmes</a> or <a href="/">return home</a>.</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default App
