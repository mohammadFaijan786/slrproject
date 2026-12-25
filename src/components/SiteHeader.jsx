import { useState, useEffect, useRef } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Products', href: '/products' },
  { label: 'Manufacturing', href: '/manufacturing' },
  { label: 'Why SLR', href: '/why-slr' },
  { label: 'Blog', href: '/blog' }
]
export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)
  const location = useLocation()
  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 60)
      const total = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      )
      if (progressRef.current)
        progressRef.current.style.transform = `scaleX(${Math.min(
          1,
          window.scrollY / total
        )})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  useEffect(() => {
    if (!menuOpen) return
    const key = event => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  }, [menuOpen])
  return (
    <header className={`neo-header ${scrolled ? 'neo-header--scrolled' : ''}`}>
      <div
        className='neo-header__progress'
        ref={progressRef}
        aria-hidden='true'
      />
      <div className='neo-header__inner'>
        <Link
          className='neo-brand'
          to='/'
          aria-label='SLR Solar home'
        >
          <img
            className='neo-brand__mark'
            src='/images/SLR-Solar-Logo.png'
            alt='SLR Solar'
            width={620}
            height={287}
          />

          <img
            className='neo-brand__tagline'
            src='/images/SLR-Solar-Tagline.png'
            alt='Sustainability, Longevity, Reliability'
            width={1645}
            height={88}
          />
        </Link>
        <nav className='neo-desktop-nav' aria-label='Primary navigation'>
          {nav.map(item => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className='neo-header__right'>
          <Link className='neo-header__cta' to='/partner-with-us'>
            Partner with us <ArrowUpRight size={17} />
          </Link>
          <button
            className='neo-menu-button'
            type='button'
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls='slr-mobile-navigation'
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
      <nav
        id='slr-mobile-navigation'
        className={`neo-mobile-nav ${menuOpen ? 'is-open' : ''}`}
        aria-label='Mobile navigation'
        aria-hidden={!menuOpen}
      >
        {nav.map(item => (
          <NavLink
            onClick={() => setMenuOpen(false)}
            to={item.href}
            end={item.href === '/'}
            key={item.href}
            tabIndex={menuOpen ? 0 : -1}
          >
            {item.label}
            <ArrowUpRight size={16} />
          </NavLink>
        ))}
        <NavLink
          to='/our-team'
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          Our Team <ArrowUpRight size={16} />
        </NavLink>
        <Link
          to='/partner-with-us'
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          Partner with us <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  )
}
