import React from 'react'
export default function AiCta() {
  return (
    <section className="aiCta bg-grid relative overflow-hidden" id="ai-cta">
      <div className="gradBlobs anima fade in" style={{ overflow: 'visible' }}>
        {/* Left Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '5%',
            '--y': '50%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.8) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.9,
          }}
        />
        {/* Right Glow */}
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '95%',
            '--y': '50%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.8) 0%, rgba(255, 98, 43, 0) 100%)',
            opacity: 0.9,
          }}
        />
        {/* Center Back-of-Text Glow */}
        <div
          className="gradBlobs__orb"
          style={{
            '--x': '50%',
            '--y': '35%',
            '--size': '60rem',
            '--blur': '10rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.6) 0%, rgba(255, 137, 81, 0.4) 50%, rgba(0,0,0,0) 100%)',
            opacity: 0.85,
          }}
        />
      </div>
      <div className="aiCta__inner relative z-[2]">
        <h2
          className="aiCta__heading h-anim anima in"
          data-spanner="h-word"
          style={{
            filter:
              'drop-shadow(0 0 20px rgba(177, 90, 248, 0.9)) drop-shadow(0 0 38px rgba(255, 137, 81, 0.75))',
          }}
        >
          <span className="h-line">
            <span className="h-word" data-i="1" data-content="MORE">
              MORE
            </span>{' '}
            <span className="h-word" data-i="2" data-content="CARE,">
              CARE,
            </span>
          </span>
          <span className="h-line">
            <span className="h-word" data-i="1" data-content="LESS">
              LESS
            </span>{' '}
            <span className="h-word" data-i="2" data-content="CHASING.">
              CHASING.
            </span>
          </span>
        </h2>

        <p className="aiCta__sub">YOU OPENED A CLINIC TO CARE, NOT TO CHASE.</p>

        <div className="aiCta__body">
          <p>
            Every missed reply is a missed patient. Lumora
            <br />
            keeps every conversation moving.
          </p>
        </div>

        <div className="aiCta__action">
          <a href="#" className="aiCta__button">
            <span className="button__inner">GET STARTED WITH LUMORA</span>
            <span className="aiCta__glow aiCta__glow--1" />
            <span className="aiCta__glow aiCta__glow--2" />
          </a>
        </div>
      </div>
    </section>
  )
}
