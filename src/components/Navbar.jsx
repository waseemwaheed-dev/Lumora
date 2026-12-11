import React, { useState } from 'react'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header className="nav">
        <div className={`nav__bar ${mobileMenuOpen ? 'nav__bar--open' : ''}`} id="nav-bar">
          <a className="nav__aiLogo" href="#ai-hero">
            <img src="/images/lumora_logo.svg" alt="Lumora" />
          </a>

          <div className="nav__rightBox">
            <a href="#offerings" className="nav__ctaButton nav__ctaButton--ai">
              <span className="button__inner">Request Pricing</span>
            </a>

            <button
              className={`nav__toggle ${mobileMenuOpen ? 'nav__toggle--active' : ''}`}
              id="nav-toggle"
              onClick={toggleMobileMenu}
              aria-label="Toggle Navigation"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      <div
        className={`nav__backdrop ${mobileMenuOpen ? 'nav__backdrop--open' : ''}`}
        onClick={closeMenu}
      />

      <div className={`nav__menu ${mobileMenuOpen ? 'nav__menu--open' : ''}`}>
        <div className="nav__menuHeaderTop">
          <a href="#" className="nav__ctaButton nav__ctaButton--ai" onClick={closeMenu}>
            <span className="button__inner">Book a Demo</span>
          </a>
          <button className="nav__menuClose" onClick={closeMenu} aria-label="Close menu">
            <svg width="38" height="18" viewBox="0 0 38 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              <line x1="3" y1="3" x2="35" y2="15"></line>
              <line x1="3" y1="15" x2="35" y2="3"></line>
            </svg>
          </button>
        </div>

        <span className="nav__linksHeader">HOME</span>
        <div className="nav__menuLinks">
          <a href="#ai-pitch" className="nav__menuLink" onClick={closeMenu}>
            <span className="nav__menuNum">01</span>
            <span>WHY LUMORA</span>
          </a>
          <a href="#ai-features" className="nav__menuLink" onClick={closeMenu}>
            <span className="nav__menuNum">02</span>
            <span>FEATURES</span>
          </a>
          <a href="#offerings" className="nav__menuLink" onClick={closeMenu}>
            <span className="nav__menuNum">03</span>
            <span>PRICING</span>
          </a>
          <a href="#faqs" className="nav__menuLink" onClick={closeMenu}>
            <span className="nav__menuNum">04</span>
            <span>FAQS</span>
          </a>
        </div>

        <span className="nav__linksHeader">SEE MORE</span>
        <div className="nav__extraLinks">
          <a href="#" className="nav__extraLink" onClick={closeMenu}>
            <span>ABOUT US</span>
          </a>
          <a href="#" className="nav__extraLink" onClick={closeMenu}>
            <span>LUMORA AI</span>
          </a>
          <a href="#" className="nav__extraLink" onClick={closeMenu}>
            <span>FREE RESOURCES</span>
          </a>
          <a href="#" className="nav__extraLink" onClick={closeMenu}>
            <span>CONTACT</span>
          </a>
        </div>

        <div className="nav__menuInfo">
          <span className="nav__menuHeader">SAY HELLO</span>
          <div>
            <a href="#" className="nav__smallLink underlink">
              hello@lumora.com
            </a>
          </div>

          <span className="nav__menuHeader">STAY CONNECTED</span>
          <div className="nav__socialLinks">
            <a href="#" className="nav__smallLink underlink">
              Instagram
            </a>
            <a href="#" className="nav__smallLink underlink">
              LinkedIn
            </a>
          </div>
        </div>

        <div className="nav__bottom">
          <a href="#offerings" className="nav__pricingBtn" onClick={closeMenu}>
            <span className="button__inner">REQUEST PRICING</span>
          </a>
        </div>
      </div>
    </>
  )
}

