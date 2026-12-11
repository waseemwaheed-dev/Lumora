import { Fragment, useEffect, useRef } from 'react'
import gsap from 'gsap'
import lottie from 'lottie-web'

const WORD =
  'h-word inline-block [transform-style:preserve-3d] will-change-transform'

const LINE =
  'h-line relative block overflow-hidden [perspective:200vw] [transform-style:preserve-3d] px-[5rem] -mx-[5rem]'

const ORBS = [
  { color: 'orange', x: '0%', y: '10%', size: '30rem', blur: '8rem' },
  { color: 'orange', x: '0%', y: '10%', size: '30rem', blur: '8rem' },
  { color: 'purple', x: '100%', y: '25%', size: '25rem', blur: '8rem' },
  { color: 'purple', x: '100%', y: '25%', size: '25rem', blur: '8rem' },
  { color: 'purple', x: '0%', y: '72%', size: '48rem', blur: '8rem' },
  { color: 'purple', x: '0%', y: '72%', size: '48rem', blur: '8rem' },
  { color: 'orange', x: '95%', y: '90%', size: '38rem', blur: '8rem' },
  { color: 'orange', x: '95%', y: '90%', size: '38rem', blur: '8rem' },
]

const CARDS = [
  {
    num: '01',
    feature: 'AI text assistant',
    heading: [
      [
        ['Reply', 1],
        ['to', 2],
        ['every', 3],
      ],
      [
        ['new', 1],
        ['lead', 2],
        ['in', 3],
      ],
      [['minutes.', 1]],
    ],
    body: 'Most clinics take hours, sometimes days, to answer a new inquiry. Lumora texts back within minutes, answers common questions, and books the visit straight into your calendar.',
    mobileImg: '/images/features/feature-sms.svg',
    mobileImg2x: '/images/features/feature-sms.svg',
    mobileAlt: 'Text conversation where the Lumora assistant books a new patient',
  },
  {
    num: '02',
    feature: 'AI phone receptionist',
    heading: [
      [
        ['Let', 1],
        ['the', 2],
        ['phone', 3],
      ],
      [
        ['answer', 1],
        ['itself', 2],
        ['while', 3],
      ],
      [
        ['you', 1],
        ['focus', 2],
        ['on', 3],
      ],
      [['care.', 1]],
    ],
    body: 'Lumora picks up every call, day or night, answers questions in a natural voice, and books new patients into your open slots.',
    mobileImg: '/images/features/feature-receptionist.svg',
    mobileImg2x: '/images/features/feature-receptionist.svg',
    mobileAlt: 'Phone call handled by the Lumora receptionist with a booking confirmed',
  },
  {
    num: '03',
    feature: 'Automated scheduling',
    heading: [
      [
        ['Your', 1],
        ['calendar,', 2],
      ],
      [
        ['filled', 1],
        ['for', 2],
        ['you.', 3],
      ],
    ],
    body: 'Lumora offers real openings, confirms the time, and sends reminders, so fewer appointments slip and fewer slots sit empty.',
    list: [
      'Instant booking links.',
      'Automatic reminders.',
      'Easy rescheduling, without the phone tag.',
    ],
    mobileImg: '/images/features/feature-calendar.svg',
    mobileImg2x: '/images/features/feature-calendar.svg',
    mobileAlt: 'Weekly calendar filling up with new appointments',
  },
  {
    num: '04',
    feature: 'Lumora CRM',
    heading: [
      [
        ['Every', 1],
        ['patient,', 2],
      ],
      [
        ['one', 1],
        ['clear', 2],
        ['pipeline.', 3],
      ],
    ],
    body: 'See who has been contacted, who is booked, and who needs a nudge, so nobody falls through the cracks.',
    list: [
      'Managed Google Ads',
      'Landing page design',
      'High-intent local traffic',
      'Analytics and reporting',
      'Budget optimization',
      'Direct CRM sync',
    ],
    mobileImg: '/images/features/feature-crm.svg',
    mobileImg2x: '/images/features/feature-crm.svg',
    mobileAlt: 'Patient pipeline with a lead moving from new to booked',
  },
  {
    num: '05',
    feature: 'AI website chat',
    heading: [
      [
        ['Open', 1],
        ['late.', 2],
      ],
      [
        ['Quick', 1],
        ['to', 2],
        ['help.', 3],
      ],
      [
        ['Ready', 1],
        ['to', 2],
        ['book.', 3],
      ],
    ],
    body: 'Lumora Chat greets visitors on your website, answers their questions, and turns browsing into booked appointments at any hour.',
    mobileImg: '/images/features/feature-chatbot.svg',
    mobileImg2x: '/images/features/feature-chatbot.svg',
    mobileAlt: 'Clinic website with the Lumora chat widget booking a visit',
  },
]

const gradientCache = new Map()

function blurredDiscAlpha(r, discR, sigma) {
  const inv = 1 / (2 * sigma * sigma)
  let sum = 0
  for (let o = 0; o < 48; o++) {
    const a = ((o + 0.5) / 48) * discR
    for (let s = 0; s < 48; s++) {
      const ang = ((s + 0.5) / 48) * Math.PI
      const d = a * a + r * r - 2 * a * r * Math.cos(ang)
      sum += a * Math.exp(-d * inv)
    }
  }
  return (2 * sum * (discR / 48) * (Math.PI / 48)) / (2 * Math.PI * sigma * sigma)
}

function applyGradient(el) {
  if (el.dataset.grad) return
  const style = getComputedStyle(el)
  const size = parseFloat(style.getPropertyValue('--size')) || 40
  const blur = parseFloat(style.getPropertyValue('--blur')) || 8
  const bg = style.backgroundColor
  const key = `${size}|${blur}|${bg}`
  let gradient = gradientCache.get(key)
  if (!gradient) {
    const match = bg.match(/[\d.]+/g) || [255, 255, 255]
    const [c, f, d] = match.map(Number)
    const a = size / 2
    const h = a + 3 * blur
    const stops = []
    for (let u = 0; u <= 14; u++) {
      const p = u / 14
      const m = u === 14 ? 0 : blurredDiscAlpha(p * h, a, blur)
      stops.push(
        `rgba(${c}, ${f}, ${d}, ${m.toFixed(3)}) ${(100 * p).toFixed(1)}%`,
      )
    }
    gradient = `radial-gradient(closest-side, ${stops.join(', ')})`
    gradientCache.set(key, gradient)
  }
  el.style.background = gradient
  el.dataset.grad = '1'
}

function makeOrbDriver(el) {
  return {
    el,
    freqA: 0.25 + 0.35 * Math.random(),
    freqB: 0.1 + 0.18 * Math.random(),
    phaseA: Math.random() * Math.PI * 2,
    phaseB: Math.random() * Math.PI * 2,
    scaleFreq: 0.15 + 0.25 * Math.random(),
    scalePhase: Math.random() * Math.PI * 2,
  }
}

function isMobileViewport() {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 800px)').matches
}

function triggerSlideAnimations(cardEl, timeouts) {
  cardEl.querySelectorAll('.anima').forEach((el) => {
    if (el.classList.contains('in')) return
    const delay = 50 * (Number(el.getAttribute('data-anima-delay')) || 0) + 100
    const id = setTimeout(() => {
      el.classList.add('in')
      if (el.classList.contains('h-anim')) {
        const words = el.querySelectorAll('.h-word')
        gsap.set(el, { opacity: 1 })
        words.forEach((word) => {
          const line = word.closest('.h-line')
          const lineIndex = Array.from(line.parentElement.children).indexOf(line)
          const wordIndex = Number(word.getAttribute('data-i')) - 1
          const wordDelay = 0.1 + lineIndex * 0.3 + wordIndex * 0.1
          gsap.fromTo(
            word,
            {
              yPercent: 75,
              rotateX: -88,
              transformOrigin: '50% 75%',
              transformPerspective: 800,
            },
            {
              yPercent: 0,
              rotateX: 0,
              duration: 0.7,
              ease: 'power4.out',
              delay: wordDelay,
            },
          )
        })
      }
    }, delay)
    timeouts.push(id)
  })
}

function CardHeading({ lines }) {
  return (
    <h2
      className="aiFeatures__cardHeading h-anim anima font-pp-right m-0 mb-[4rem] w-[58rem] max-w-full text-[6rem] leading-[1.02] uppercase mob:mb-[2rem] mob:mt-[0.5rem] mob:w-full mob:text-[2.4rem] mob:leading-[1.2]"
      data-spanner="h-word"
    >
      {lines.map((line, li) => (
        <span className={LINE} key={li}>
          {line.map(([text, i]) => (
            <Fragment key={i}>
              <span className={WORD} data-i={i} data-content={text}>
                {text}
              </span>{' '}
            </Fragment>
          ))}
        </span>
      ))}
    </h2>
  )
}

function CardMedia({ card }) {
  const lottieContainerRef = useRef(null)

  useEffect(() => {
    if (!card.lottie || !lottieContainerRef.current) return

    const anim = lottie.loadAnimation({
      container: lottieContainerRef.current,
      renderer: 'svg',
      loop: true,
      autoplay: true,
      path: card.lottie,
    })

    return () => {
      anim.destroy()
    }
  }, [card.lottie])

  return (
    <div className="aiFeatures__cardMedia anima fade mob:order-last mob:mx-auto mob:mt-[1.5rem] mob:mb-[2rem] mob:block mob:h-auto mob:w-[calc(100%-3.2rem)] mob:rounded-[0.5rem] mob:border-2 mob:border-[#212121] mob:static mob:[transform:none] mob:overflow-hidden absolute top-0 right-[2rem] flex h-full w-[56rem] items-center justify-center py-[2.5rem]">
      {card.video && (
        <video
          className="aiFeatures__video mob:hidden absolute top-1/2 left-1/2 max-h-[92%] max-w-full -translate-x-1/2 -translate-y-1/2 object-contain"
          autoPlay
          muted
          playsInline
          loop
        >
          <source src={card.video} type="video/mp4" />
        </video>
      )}

      {card.lottie ? (
        <div
          ref={lottieContainerRef}
          className="aiFeatures__lottie flex h-full w-full items-center justify-center overflow-hidden"
        />
      ) : null}

      <picture
        className={`h-full w-full flex items-center justify-center ${card.video || card.lottie ? 'hidden' : 'block'
          }`}
      >
        <source
          srcSet={`${card.mobileImg} 1x, ${card.mobileImg2x} 2x`}
          media="(max-width: 800px)"
        />
        <source
          srcSet={`${card.mobileImg} 1x, ${card.mobileImg2x} 2x`}
          media="(min-width: 800px)"
        />
        <img
          src={card.mobileImg}
          className="img block h-full w-full object-contain mob:h-auto mob:max-h-[52rem]"
          alt={card.mobileAlt}
        />
      </picture>
    </div>
  )
}

function AiFeaturesacard() {
  const sectionRef = useRef(null)
  const slidesRef = useRef(null)
  const blobsRef = useRef(null)
  const progressRef = useRef(null)
  const cardRefs = useRef([])
  const animatedSlidesRef = useRef(new Set())
  const slideTimeoutsRef = useRef([])
  const currentSlideRef = useRef(-1)

  useEffect(() => {
    const blobs = blobsRef.current
    if (!blobs) return

    const orbEls = Array.from(blobs.querySelectorAll('.gradBlobs__orb'))
    orbEls.forEach(applyGradient)

    const drivers = orbEls.map(makeOrbDriver)
    const tOffset = 1e5 * Math.random()
    const startedAt = performance.now()

    gsap.set(orbEls, { opacity: 0, xPercent: -50, yPercent: -50, scale: 1 })
    gsap.to(blobs, { opacity: 1, duration: 0.9 })

    const pulseOrbs = () => {
      const n = 0.0025 * (performance.now() - startedAt) + tOffset
      for (const orb of drivers) {
        if (!orb.el.isConnected) continue
        const opacity =
          0.75 +
          0.25 * Math.sin(n * orb.freqA + orb.phaseA) +
          0.15 * Math.sin(n * orb.freqB + orb.phaseB)
        const scale = 1 + 0.25 * Math.sin(n * orb.scaleFreq + orb.scalePhase)
        gsap.set(orb.el, {
          opacity: Math.min(1, opacity),
          scale,
          xPercent: -50,
          yPercent: -50,
        })
      }
    }

    gsap.ticker.add(pulseOrbs)
    return () => {
      gsap.ticker.remove(pulseOrbs)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const slides = slidesRef.current
    const progressInner = progressRef.current
    if (!section || !slides) return

    const numCards = CARDS.length
    let raf = 0

    const clearTimeouts = () => {
      slideTimeoutsRef.current.forEach(clearTimeout)
      slideTimeoutsRef.current = []
    }

    const render = () => {
      if (isMobileViewport()) {
        cardRefs.current.forEach((el, index) => {
          if (!el) return
          el.style.transform = 'none'
          el.classList.add('is-active')
          if (!animatedSlidesRef.current.has(index)) {
            animatedSlidesRef.current.add(index)
            triggerSlideAnimations(el, slideTimeoutsRef.current)
          }
        })
        if (progressInner) progressInner.style.width = '0%'
        raf = requestAnimationFrame(render)
        return
      }

      const rect = section.getBoundingClientRect()
      const scrollRange = rect.height - window.innerHeight
      const progress = Math.max(0, Math.min(1, -rect.top / scrollRange))

      if (progressInner) {
        progressInner.style.width = `${100 * progress}%`
      }

      const remPx =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
      const offset = 6 * remPx

      cardRefs.current.forEach((el, index) => {
        if (!el) return

        if (index === 0) {
          el.style.transform = 'translateY(-50%) translateX(0px)'
        } else {
          const start = (index - 1) / (numCards - 1)
          const end = index / (numCards - 1)
          const local = Math.max(
            0,
            Math.min(1, (progress - start) / (end - start)),
          )
          const x = Math.max(0, (1 - local) * (window.innerWidth + offset))
          el.style.transform = `translateY(-50%) translateX(${x}px)`

          if (local >= 0.25 && !animatedSlidesRef.current.has(index)) {
            animatedSlidesRef.current.add(index)
            triggerSlideAnimations(el, slideTimeoutsRef.current)
          }
        }
      })

      if (
        !animatedSlidesRef.current.has(0) &&
        rect.top < window.innerHeight
      ) {
        animatedSlidesRef.current.add(0)
        const first = cardRefs.current[0]
        if (first) triggerSlideAnimations(first, slideTimeoutsRef.current)
      }

      const activeSlide = Math.round(progress * (numCards - 1))
      if (activeSlide !== currentSlideRef.current) {
        currentSlideRef.current = activeSlide
        cardRefs.current.forEach((el, index) => {
          el?.classList.toggle('is-active', index === activeSlide)
        })
      }

      raf = requestAnimationFrame(render)
    }

    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeouts()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="aiFeatures relative z-10 my-[10rem] h-[calc(var(--num-cards)*100vh)] mob:my-0 mob:h-auto mob:overflow-hidden mob:px-[1.6rem] mob:py-[6rem]"
      id="ai-features"
      style={{ '--num-cards': CARDS.length }}
    >
      <div className="aiFeatures__sticky sticky top-0 h-screen mob:static mob:h-auto mob:overflow-hidden">
        <div
          className="gradBlobs anima fade pointer-events-none absolute inset-0 opacity-[0.66] in"
          ref={blobsRef}
        >
          {ORBS.map((orb, i) => (
            <div
              key={i}
              className={`gradBlobs__orb gradBlobs__orb--${orb.color} absolute left-[var(--x,50%)] top-[var(--y,50%)] h-[calc(var(--size,40rem)+6*var(--blur,8rem))] w-[calc(var(--size,40rem)+6*var(--blur,8rem))] rounded-full will-change-[transform,opacity] ${orb.color === 'orange' ? 'bg-[#ff622b]' : 'bg-[#b15af8]'
                }`}
              style={{
                '--x': orb.x,
                '--y': orb.y,
                '--size': orb.size,
                '--blur': orb.blur,
              }}
            />
          ))}
        </div>

        <div
          className="aiFeatures__slides relative h-full mob:static mob:flex mob:h-auto mob:flex-col mob:gap-[2rem]"
          ref={slidesRef}
        >
          {CARDS.map((card, index) => (
            <div
              key={card.num}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className="aiFeatures__card absolute top-[48%] left-[calc(50%-62.5rem)] h-[68rem] max-h-[calc(100vh-12rem)] w-[125rem] max-w-[calc(100%-12rem)] mob:max-w-full rounded-[1rem] border border-solid border-white/10 bg-[#131313] will-change-transform mob:relative mob:top-auto mob:left-auto mob:h-auto mob:w-full mob:will-change-auto mob:[transform:none!important] mob:flex mob:flex-col"
            >
              <CardMedia card={card} />

              <div className="aiFeatures__cardInner ml-[6.2rem] w-[75rem] max-w-full pt-[2rem] pb-[3rem] mob:ml-0 mob:w-full mob:p-[2rem] mob:pt-[2.5rem] mob:pb-[1.5rem]">
                <span className="aiFeatures__cardNum font-pp-right mb-[1.5rem] block text-[12rem] leading-[0.85] tracking-[0.02em] text-white mob:mb-[0.5rem] mob:block mob:text-[5rem] mob:leading-none mob:tracking-[0.01em] mob:static mob:top-auto mob:left-auto mob:transform-none mob:opacity-100 mob:text-white">
                  {card.num}
                </span>

                <div className="aiFeatures__cardFeature mb-[1.2rem] bg-gradient-to-b from-[#b15af8] to-[#ff8951] bg-clip-text text-[1.3rem] leading-[1.92] font-normal tracking-[0.091rem] uppercase [-webkit-text-fill-color:transparent] mob:opacity-100">
                  {card.feature}
                </div>

                <CardHeading lines={card.heading} />

                <div
                  className="aiFeatures__cardBody anima fade mb-[2.5rem] max-w-[44rem] text-[2rem] leading-[1.25] mob:mb-[1.8rem] mob:mt-[1.2rem] mob:w-full mob:max-w-full mob:text-[1.5rem] mob:leading-[1.5]"
                  data-anima-delay="3"
                >
                  <p className="m-0">{card.body}</p>
                </div>

                {card.subheading && (
                  <p
                    className="aiFeatures__cardSubheading anima fadeUp font-pp-right m-0 text-[2.5rem] leading-none uppercase mob:mt-[3rem] mob:text-[1.6rem]"
                    data-anima-delay="4"
                  >
                    {card.subheading}
                  </p>
                )}

                {card.list && (
                  <ul className="aiFeatures__cardList m-0 flex w-full list-none flex-wrap gap-x-[2rem] gap-y-[2rem] p-0 mob:gap-[1rem]">
                    {card.list.map((item, li) => (
                      <li
                        key={item}
                        className="anima fadeUp relative max-w-[34rem] min-w-[34rem] pl-[4rem] text-[2rem] leading-[1.25] font-medium mob:max-w-full mob:min-w-full mob:pl-[3rem] mob:text-[1.6rem]"
                        data-anima-delay={5 + li}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="aiFeatures__progress absolute bottom-[3rem] left-1/2 h-[1.7rem] w-[125rem] max-w-[calc(100%-12rem)] -translate-x-1/2 rounded-[2rem] bg-[#212121] p-[0.4rem] mob:hidden">
          <div
            ref={progressRef}
            className="aiFeatures__progressInner relative h-[0.9rem] w-0 rounded-[2rem] bg-gradient-to-l from-[#b15af8] from-[37.7%] to-[#ff8951] to-[78.26%]"
          />
        </div>
      </div>
    </section>
  )
}

export default AiFeaturesacard


