import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const banner1Items = [
  'Replies to new leads in minutes',
  'Answers questions and books the visit for you.',
  'Replies to new leads in minutes',
  'Answers questions and books the visit for you.',
  'Replies to new leads in minutes',
  'Answers questions and books the visit for you.',
  'Replies to new leads in minutes',
  'Answers questions and books the visit for you.',
]

const banner2Items = [
  'See exactly who needs a follow-up',
  'Every message saved in one place.',
  'See exactly who needs a follow-up',
  'Every message saved in one place.',
  'See exactly who needs a follow-up',
  'Every message saved in one place.',
  'See exactly who needs a follow-up',
  'Every message saved in one place.',
]

const banner3Items = [
  'More time for your patients.',
  'Let Lumora handle the rest',
  'More time for your patients.',
  'Let Lumora handle the rest',
  'More time for your patients.',
  'Let Lumora handle the rest',
  'More time for your patients.',
  'Let Lumora handle the rest',
]

export default function AiBanners() {
  const sectionRef = useRef(null)
  const rail1Ref = useRef(null)
  const rail2Ref = useRef(null)
  const rail3Ref = useRef(null)

  useEffect(() => {
    const rails = [
      { ref: rail1Ref },
      { ref: rail2Ref },
      { ref: rail3Ref },
    ]

    let ctx = gsap.context(() => {
      rails.forEach(({ ref }) => {
        if (!ref.current) return

        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const velocity = self.getVelocity()
            const boost = Math.min(Math.abs(velocity / 1500), 2)
            gsap.to(ref.current, {
              timeScale: 1 + boost,
              duration: 0.6,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="aiBanners bg-grid relative overflow-hidden" id="ai-banners" ref={sectionRef}>
      <div className="gradBlobs anima fade in" style={{ overflow: 'visible' }}>
        <div
          className="gradBlobs__orb gradBlobs__orb--purple"
          style={{
            '--x': '15%',
            '--y': '90%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(177, 90, 248, 0.75) 0%, rgba(177, 90, 248, 0) 100%)',
            opacity: 0.9,
          }}
        />
        <div
          className="gradBlobs__orb gradBlobs__orb--orange"
          style={{
            '--x': '85%',
            '--y': '90%',
            '--size': '45rem',
            '--blur': '8rem',
            background:
              'radial-gradient(closest-side, rgba(255, 98, 43, 0.75) 0%, rgba(255, 98, 43, 0) 100%)',
            opacity: 0.9,
          }}
        />
      </div>
      {/* Row 1 */}
      <div className="rollingBanner">
        <div
          ref={rail1Ref}
          className="rollingBanner__rail rollingBanner__rail--left"
          data-looper=".aiBanners"
          data-looper-speed="-0.1"
        >
          {banner1Items.map((text, idx) => (
            <React.Fragment key={`b1-1-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
          {banner1Items.map((text, idx) => (
            <React.Fragment key={`b1-2-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="rollingBanner">
        <div
          ref={rail2Ref}
          className="rollingBanner__rail rollingBanner__rail--right"
          data-looper=".aiBanners"
          data-looper-speed="0.1"
        >
          {banner2Items.map((text, idx) => (
            <React.Fragment key={`b2-1-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
          {banner2Items.map((text, idx) => (
            <React.Fragment key={`b2-2-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Row 3 */}
      <div className="rollingBanner">
        <div
          ref={rail3Ref}
          className="rollingBanner__rail rollingBanner__rail--left"
          data-looper=".aiBanners"
          data-looper-speed="-0.1"
        >
          {banner3Items.map((text, idx) => (
            <React.Fragment key={`b3-1-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
          {banner3Items.map((text, idx) => (
            <React.Fragment key={`b3-2-${idx}`}>
              <span>{text}</span>
              <img src="/images/star.svg" alt="" />
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
