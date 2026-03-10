import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import HowItWorks from './components/HowItWorks'
import Demo from './components/Demo'
import ValueProps from './components/ValueProps'
import Leaderboard from './components/Leaderboard'
import Technical from './components/Technical'
import Pricing from './components/Pricing'
import BlogRoll from './components/BlogRoll'
import Signup from './components/Signup'
import Footer from './components/Footer'
import BlogPost from './components/BlogPost'
import BlogIndex from './components/BlogIndex'
import Login from './components/Login'

type Route = { type: 'home' } | { type: 'blog'; slug: string } | { type: 'blog-index' } | { type: 'login' }

function getRoute(): Route {
  const path = window.location.pathname
  const blogMatch = path.match(/^\/blog\/(.+)$/)
  if (blogMatch) return { type: 'blog', slug: blogMatch[1] }
  if (path === '/blog') return { type: 'blog-index' }
  if (path === '/login') return { type: 'login' }
  return { type: 'home' }
}

function navigate(path: string) {
  window.history.pushState(null, '', path)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)

  useEffect(() => {
    const handleNav = () => setRoute(getRoute())
    window.addEventListener('popstate', handleNav)
    return () => window.removeEventListener('popstate', handleNav)
  }, [])

  const handleBack = () => navigate('/')

  if (route.type === 'blog') {
    return <BlogPost slug={route.slug} onBack={handleBack} />
  }

  if (route.type === 'blog-index') {
    return <BlogIndex onBack={handleBack} />
  }

  if (route.type === 'login') {
    return <Login onBack={handleBack} />
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <Navbar />
      <Hero />
      <Problem />
      <HowItWorks />
      <Demo />
      <ValueProps />
      <Leaderboard />
      <BlogRoll />
      <Technical />
      <Pricing />
      <Signup />
      <Footer />
    </div>
  )
}

// Export for use by other components
export { navigate }
