import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const ORANGE_ORBS = [
  { x: '90%', y: '10%', size: '38rem', blur: '8rem' },
  { x: '95%', y: '5%', size: '32rem', blur: '8rem' },
  { x: '100%', y: '15%', size: '32rem', blur: '8rem' },
]

const PURPLE_ORBS = [
  { x: '10%', y: '85%', size: '42rem', blur: '8rem' },
  { x: '5%', y: '90%', size: '38rem', blur: '8rem' },
  { x: '0%', y: '80%', size: '35rem', blur: '8rem' },
]

function expandOrbs(orbs, color) {
  return orbs.flatMap((orb, i) => [
    { ...orb, key: `${color}-${i}-a`, color },
    { ...orb, key: `${color}-${i}-b`, color },
  ])
}

const ALL_ORBS = [
  ...expandOrbs(ORANGE_ORBS, 'orange'),
  ...expandOrbs(PURPLE_ORBS, 'purple'),
]

const WORD =
  'h-word inline-block [transform-style:preserve-3d] will-change-transform'

const WORD_ECHO =
  `${WORD} relative ` +
  'before:content-[attr(data-content)] before:absolute before:top-[0.5rem] before:left-0 before:w-full before:text-[#ff622b] before:-z-[1] before:blur-[0.5rem] before:scale-x-[1.01] ' +
  'after:content-[attr(data-content)] after:absolute after:top-[1rem] after:left-0 after:w-full after:text-[#b15af8] after:-z-[2] after:blur-[1rem] after:scale-x-[1.02] ' +
  'mob:before:top-[0.25rem] mob:before:left-0 mob:before:blur-[0.5rem] mob:before:opacity-90 ' +
  'mob:after:top-[0.5rem] mob:after:left-0 mob:after:blur-[1rem] mob:after:opacity-90'

const LINE =
  'h-line relative block overflow-hidden [perspective:200vw] [transform-style:preserve-3d] px-[5rem] -mx-[5rem]'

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

function AiHero() {
  const sectionRef = useRef(null)
  const blobsRef = useRef(null)

  useEffect(() => {
    const root = sectionRef.current
    const blobs = blobsRef.current
    if (!root || !blobs) return

    const orbEls = Array.from(blobs.querySelectorAll('.gradBlobs__orb'))
    orbEls.forEach(applyGradient)

    const drivers = orbEls.map(makeOrbDriver)
    const tOffset = 1e5 * Math.random()
    const startedAt = performance.now()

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

    const ctx = gsap.context(() => {
      const heading = root.querySelector('.h-anim')
      const words = root.querySelectorAll('.h-word')
      const fadeEls = root.querySelectorAll('.fade.anima')
      const fadeUpEls = root.querySelectorAll('.fadeUp.anima')

      gsap.set(heading, { opacity: 0 })
      gsap.set(words, {
        yPercent: 75,
        rotateX: -88,
        transformOrigin: '50% 75%',
        transformPerspective: 800,
      })
      gsap.set(fadeEls, { opacity: 0 })
      gsap.set(fadeUpEls, { opacity: 0, y: '3rem' })
      gsap.set(orbEls, { opacity: 0, xPercent: -50, yPercent: -50, scale: 1 })

      const tl = gsap.timeline()
      tl.to(heading, { opacity: 1, duration: 0.01 }, 0.1)

      words.forEach((word) => {
        const line = word.closest('.h-line')
        const lineIndex = Array.from(line.parentElement.children).indexOf(line)
        const wordIndex = Number(word.getAttribute('data-i')) - 1
        const delay = 0.1 + lineIndex * 0.3 + wordIndex * 0.1

        tl.to(
          word,
          {
            yPercent: 0,
            rotateX: 0,
            duration: 0.7,
            ease: 'power4.out',
          },
          delay,
        )
      })

      fadeEls.forEach((el) => {
        const delayAttr = Number(el.getAttribute('data-anima-delay')) || 0
        const delay = (delayAttr * 50 + 100) / 1000
        tl.to(el, { opacity: 1, duration: 0.9, ease: 'none' }, delay)
      })

      fadeUpEls.forEach((el) => {
        const delayAttr = Number(el.getAttribute('data-anima-delay')) || 0
        const delay = (delayAttr * 50 + 100) / 1000
        tl.to(
          el,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power4.out',
          },
          delay,
        )
      })

      gsap.ticker.add(pulseOrbs)
    }, root)

    return () => {
      gsap.ticker.remove(pulseOrbs)
      ctx.revert()
    }
  }, [])

  return (
    <section
      className="bg-grid relative h-[94rem] max-h-screen mob:h-screen mob:overflow-hidden"
      id="ai-hero"
      ref={sectionRef}
    >
      <div
        className="gradBlobs fade anima pointer-events-none absolute inset-0 opacity-[0.85]"
        ref={blobsRef}
      >
        {ALL_ORBS.map((orb) => (
          <div
            key={orb.key}
            className={`gradBlobs__orb absolute left-[var(--x,50%)] top-[var(--y,50%)] h-[calc(var(--size,40rem)+6*var(--blur,8rem))] w-[calc(var(--size,40rem)+6*var(--blur,8rem))] rounded-full will-change-[transform,opacity] ${
              orb.color === 'orange' ? 'bg-[#ff622b]' : 'bg-[#b15af8]'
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

      <h1
        className="h-anim absolute top-[43%] left-0 w-full -translate-y-1/2 text-center font-pp-right text-[16rem] leading-[0.92] font-bold uppercase text-[#f4f4f4] mob:top-[44%] mob:text-[5.8rem] mob:leading-[0.88] mob:tracking-tight px-4 mob:px-1"
        data-spanner="h-word"
      >
        <span className={LINE}>
          <span className={WORD} data-i="1" data-content="Turn">
            Turn
          </span>{' '}
          <span className={WORD} data-i="2" data-content="every">
            every
          </span>{' '}
        </span>
        <span className={LINE}>
          <span className={WORD} data-i="1" data-content="inquiry">
            inquiry
          </span>{' '}
          <span className={WORD} data-i="2" data-content="into">
            into
          </span>{' '}
          <span className={WORD} data-i="3" data-content="a">
            a
          </span>{' '}
        </span>
        <span className={LINE}>
          <span className={WORD_ECHO} data-i="1" data-content="booked">
            booked
          </span>{' '}
          <span className={WORD_ECHO} data-i="2" data-content="patient">
            patient
          </span>{' '}
        </span>
      </h1>

      <div className="absolute bottom-[2.5rem] left-[3.7rem] flex w-[calc(100%-7.4rem)] items-center justify-between mob:bottom-[1.6rem] mob:left-[1.6rem] mob:w-[calc(100%-3.2rem)]">
        <div
          className="fadeUp anima flex h-[4.5rem] w-auto items-center justify-center rounded-[0.5rem] bg-[#212121] px-[1rem] mob:hidden"
          data-anima-delay="9"
        >
          <img
            className="h-[2.5rem] w-auto"
            src="/images/icon-bucket-p.svg"
            alt=""
          />
        </div>
        <p
          className="fade anima m-0 text-[2rem] text-[#f4f4f4] mob:absolute mob:bottom-[9.5rem] mob:left-1/2 mob:w-[26rem] mob:-translate-x-1/2 mob:text-center mob:text-[1.5rem] mob:leading-[2.2rem] mob:font-normal mob:text-white/90"
          data-anima-delay="10"
        >
          Your clinic’s front desk, powered by AI.
        </p>
        <div
          className="fadeUp anima flex h-[4.5rem] w-auto items-center justify-center rounded-[0.5rem] bg-[#212121] px-[1rem] mob:hidden"
          data-anima-delay="11"
        >
          <img
            className="h-[2.5rem] w-auto"
            src="/images/arrow-thin-white.svg"
            alt=""
          />
        </div>
      </div>
    </section>
  )
}

export default AiHero
