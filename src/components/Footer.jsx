import React, { useState } from 'react'

export default function Footer() {
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (firstName && email) {
      setSubmitted(true)
    }
  }

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer patch-ai bg-grid relative overflow-hidden" id="footer">
      <div className="gradBlobs anima fade in" style={{ overflow: 'visible' }}>
        {/* Top Center Ambient Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '50%',
            '--y': '10%',
            '--size': '50rem',
            '--blur': '10rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.5) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.85,
          }}
        />
        {/* Bottom Left Purple Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '10%',
            '--y': '75%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.75) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.9,
          }}
        />
        {/* Bottom Right Orange Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '90%',
            '--y': '75%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.75) 0%, rgba(255, 98, 43, 0) 100%)',
            opacity: 0.9,
          }}
        />
      </div>
      <div className="footer__inner relative z-[2]">
        <div className="footer__top">
          <div className="footer__topLeft">
            <div className="footer__logo">
              <img className="footer__aiLogo" src="/images/lumora_logo.svg" alt="Lumora" />
            </div>
            <div className="footer__col u-hideMobile">
              <span className="footer__header">Stay Connected</span>
              <div>
                <a
                  href="#"
                  className="footer__link underlink"
                >
                  Instagram
                </a>
              </div>
              <div>
                <a
                  href="#"
                  className="footer__link underlink"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          <div className="footer__topRight">
            <div className="footer__row footer__row--subscribe">
              <div className="footer__subscribe">
                <p>Get Lumora news and clinic growth tips</p>
                <div className="subscribe">
                  {submitted ? (
                    <div className="subscribe__success">
                      Thanks for subscribing!
                    </div>
                  ) : (
                    <form className="subscribe__form" onSubmit={handleSubscribe}>
                      <div className="subscribe__inputs">
                        <div className="subscribe__field">
                          <input
                            type="text"
                            required
                            placeholder="First name*"
                            className="subscribe__input"
                            value={firstName}
                            onChange={(e) => setFirstName(e.target.value)}
                          />
                        </div>
                        <div className="subscribe__field">
                          <input
                            type="email"
                            required
                            placeholder="Email*"
                            className="subscribe__input"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="subscribe__submit"
                        aria-label="Submit"
                      >
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="12 5 19 12 12 19" />
                        </svg>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

            <div className="footer__row footer__row--links">
              <div className="footer__col">
                <span className="footer__header">More Info</span>
                <div>
                  <a href="#ai-pitch" className="footer__link underlink">
                    Why Lumora
                  </a>
                </div>
                <div>
                  <a href="#ai-features" className="footer__link underlink">
                    Features
                  </a>
                </div>
                <div>
                  <a href="#offerings" className="footer__link underlink">
                    Pricing
                  </a>
                </div>
                <div>
                  <a href="#faqs" className="footer__link underlink">
                    FAQs
                  </a>
                </div>
              </div>

              <div className="footer__col">
                <span className="footer__header">Say Hello</span>
                <div>
                  <a
                    href="#"
                    className="footer__link underlink"
                  >
                    hello@lumora.com
                  </a>
                </div>
              </div>

              <div className="footer__col">
                <span className="footer__header">Free Downloads</span>
                <div>
                  <a
                    href="#"
                    className="footer__link underlink"
                  >
                    Clinic Marketing Calendar
                  </a>
                </div>
                <div>
                  <a
                    href="#"
                    className="footer__link underlink"
                  >
                    Front Desk Call Guide
                  </a>
                </div>
              </div>

              <div className="footer__col">
                <span className="footer__header">Let’s Talk</span>
                <a href="#" className="button button--ai footer__ctaBtn">
                  <span className="button__inner">Book a call</span>
                  <span className="button__inner">Book a call</span>
                </a>
              </div>

              <div className="footer__col u-showMobile">
                <span className="footer__header">Social</span>
                <div>
                  <a
                    href="#"
                    className="footer__link underlink"
                  >
                    Instagram
                  </a>
                </div>
                <div>
                  <a
                    href="#"
                    className="footer__link underlink"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="footer__col u-showMobile">
                <a href="#" className="underlink u-showMobile">
                  Terms and Privacy
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <a href="#" className="underlink u-hideMobile">
            TERMS AND PRIVACY
          </a>
          <span>© 2026 LUMORA. ALL RIGHTS RESERVED.</span>
          <a href="#top" onClick={scrollToTop} className="underlink">
            BACK TO TOP
          </a>
        </div>
      </div>
    </footer>
  )
}
