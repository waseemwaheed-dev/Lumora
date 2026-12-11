import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const WORD =
  'h-word inline-block [transform-style:preserve-3d] will-change-transform'

const WORD_LOVE =
  `${WORD} relative ` +
  'before:pointer-events-none before:absolute before:top-0 before:-left-[0.075em] before:z-[-1] before:h-full before:w-[calc(100%+0.15em)] before:content-[""] ' +
  'before:bg-gradient-to-b before:from-[#b15af8] before:to-[#ff8951]'

const LINE =
  'h-line relative block overflow-hidden [perspective:200vw] [transform-style:preserve-3d] px-[5rem] -mx-[5rem]'

const CARDS = [
  {
    label: 'New inquiries wait hours for a reply',
    icon: '/images/ai_pitch_icon1.svg',
    iconGrad: '/images/ai_pitch_icon1_grad.svg',
  },
  {
    label: 'Follow-ups quietly get forgotten',
    icon: '/images/ai_pitch_icon2.svg',
    iconGrad: '/images/ai_pitch_icon2_grad.svg',
  },
  {
    label: 'Your schedule swings from full to empty',
    icon: '/images/ai_pitch_icon3.svg',
    iconGrad: '/images/ai_pitch_icon3_grad.svg',
  },
  {
    label: 'Another front-desk hire feels costly and hard to manage',
    icon: '/images/ai_pitch_icon4.svg',
    iconGrad: '/images/ai_pitch_icon4_grad.svg',
  },
]

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
const easeInCubic = (t) => t * t * t

function isOnScreen(el) {
  const r = el.getBoundingClientRect()
  return r.bottom > 0 && r.top < window.innerHeight
}

function AiPitch() {
  const leftInnerRef = useRef(null)
  const canvasRef = useRef(null)
  const cardsRef = useRef(null)
  const [activeIdx, setActiveIdx] = useState(0)
  const animatedRef = useRef(false)

  useEffect(() => {
    const root = leftInnerRef.current
    if (!root) return

    const heading = root.querySelector('.h-anim')
    const words = root.querySelectorAll('.h-word')
    const sub = root.querySelector('.aiPitch__sub')

    gsap.set(heading, { opacity: 0 })
    gsap.set(words, {
      yPercent: 75,
      rotateX: -88,
      transformOrigin: '50% 75%',
      transformPerspective: 800,
    })
    gsap.set(sub, { opacity: 0, rotation: '2deg', y: '5rem' })

    const play = () => {
      if (animatedRef.current) return
      animatedRef.current = true

      const tl = gsap.timeline()
      tl.to(heading, { opacity: 1, duration: 0.01 }, 0.1)

      words.forEach((word) => {
        const line = word.closest('.h-line')
        const lineIndex = Array.from(line.parentElement.children).indexOf(line)
        const wordIndex = Number(word.getAttribute('data-i')) - 1
        const delay = 0.1 + lineIndex * 0.3 + wordIndex * 0.1
        tl.to(
          word,
          { yPercent: 0, rotateX: 0, duration: 0.7, ease: 'power4.out' },
          delay,
        )
      })

      const subDelay = (30 * 50 + 100) / 1000
      tl.to(
        sub,
        {
          opacity: 1,
          y: 0,
          rotation: -2,
          duration: 0.5,
          ease: 'power4.out',
        },
        subDelay,
      )
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) play()
      },
      { threshold: 0.1, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(root)

    return () => {
      io.disconnect()
      gsap.killTweensOf([heading, words, sub])
    }
  }, [])

  useEffect(() => {
    const wrap = cardsRef.current
    if (!wrap) return

    const items = Array.from(wrap.querySelectorAll('[data-scroll-active-item]'))
    let raf = 0
    let last = -1

    const tick = () => {
      const s = window.innerHeight
      const target = s / 1.9
      let best = 0
      let bestDist = Infinity
      items.forEach((el, i) => {
        const r = el.getBoundingClientRect()
        const dist = Math.abs(r.top + r.height / 2 - target)
        if (dist < bestDist) {
          bestDist = dist
          best = i
        }
      })
      if (best !== last) {
        last = best
        setActiveIdx(best)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const HEART_SRC = '/images/ai_heart.svg'
    const spawnRate = 200
    const showTime = 1000
    const shrinkTime = 500
    let spawnTime = -500
    let width = canvas.offsetWidth || 500
    let height = canvas.offsetHeight || 400
    const hearts = []
    let last = performance.now()
    let rafId = 0

    const drawHeart = (h) => {
      h.el.style.opacity = Math.min(1, Math.max(0, h.scale * 1.5)).toString()
      h.el.style.transform = `translate3d(${h.pos.x * width}px, ${h.pos.y * height}px, 0) rotateZ(${h.rot}deg) scale(${h.scale * h.size})`
    }

    const spawnHeart = () => {
      width = canvas.offsetWidth || width || 500
      height = canvas.offsetHeight || height || 400

      const t = Math.random() * Math.PI * 2
      const n = 0.4 * Math.pow(Math.random(), 2)
      const x = 0.5 + Math.cos(t) * n
      const y = 0.5 + Math.sin(t) * n

      const el = document.createElement('span')
      el.className =
        'heart pointer-events-none absolute -mt-[4rem] -ml-[4rem] w-[8rem] mob:w-[5rem] mob:-mt-[2.5rem] mob:-ml-[2.5rem]'
      const img = document.createElement('img')
      img.src = HEART_SRC
      img.alt = ''
      img.className = 'block w-full h-auto'
      el.appendChild(img)
      canvas.appendChild(el)

      const heart = {
        el,
        pos: { x, y },
        vel: {
          x: 0.3 * (Math.random() - 0.5),
          y: 0.1 * (Math.random() - 0.5),
        },
        rot: 20 * (Math.random() - 0.5),
        scale: 0,
        size: 0.5 + 0.7 * Math.random(),
        t: 0,
        r: 100 * Math.random(),
        life: (0.8 + 0.6 * Math.random()) * showTime,
      }
      drawHeart(heart)
      hearts.push(heart)
    }

    const onResize = () => {
      width = canvas.offsetWidth || 500
      height = canvas.offsetHeight || 400
    }
    window.addEventListener('resize', onResize)

    const tick = (now) => {
      const e = Math.min(now - last, 100)
      last = now

      width = canvas.offsetWidth || width || 500
      height = canvas.offsetHeight || height || 400

      spawnTime += 0.6 * e
      if (spawnTime > spawnRate) {
        spawnHeart()
        spawnTime -= spawnRate * (0.5 + Math.random())
      }

      for (let n = hearts.length - 1; n >= 0; n--) {
        const r = hearts[n]
        r.t += e
        r.vel.y -= (0.25 * e) / 1000 / r.size
        r.vel.x += (0.1 * Math.sin(r.r + r.t / 200) * e) / 1000
        r.pos.x += (r.vel.x * e) / 1000
        r.pos.y += (r.vel.y * e) / 1000
        r.rot += (100 * r.vel.x * e) / 1000
        if (r.t < r.life) r.scale = easeOutCubic(r.t / r.life)
        else r.scale = 1 - easeInCubic((r.t - r.life) / shrinkTime)
        if (r.t > r.life + shrinkTime) {
          r.el.remove()
          hearts.splice(n, 1)
        }
      }
      for (const h of hearts) drawHeart(h)

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', onResize)
      hearts.forEach((h) => h.el.remove())
      hearts.length = 0
    }
  }, [])

  return (
    <section
      className="aiPitch relative px-[4rem] py-[8rem] mob:mb-[8rem] mob:px-[1rem] mob:py-[6rem]"
      id="ai-pitch"
    >
      <div className="aiPitch__left pointer-events-none absolute top-[8rem] bottom-[12rem] left-[4rem] z-[1] w-[85rem] mob:pointer-events-auto mob:static mob:bottom-auto mob:top-auto mob:h-auto mob:w-full mob:px-[0.6rem]">
        <div
          className="aiPitch__leftInner sticky top-[12rem] w-full"
          ref={leftInnerRef}
        >
          <h2 className="aiPitch__heading h-anim font-pp-right m-0 text-[12rem] leading-[0.9] font-bold uppercase text-[#f4f4f4] mob:mb-[10rem] mob:text-[5rem]">
            <span className={LINE}>
              <span className={WORD} data-i="1" data-content="Your">
                Your
              </span>{' '}
              <span className={WORD} data-i="2" data-content="time">
                time
              </span>{' '}
            </span>
            <span className={LINE}>
              <span className={WORD} data-i="1" data-content="belongs">
                belongs
              </span>{' '}
              <span className={WORD} data-i="2" data-content="to">
                to
              </span>{' '}
            </span>
            <span className={LINE}>
              <span className={WORD_LOVE} data-i="1" data-content="care">
                care
              </span>{' '}
              <span className={WORD} data-i="2" data-content="-">
                -
              </span>{' '}
              <span className={WORD} data-i="3" data-content="not">
                not
              </span>{' '}
            </span>
            <span className={LINE}>
              <span className={WORD} data-i="1" data-content="paperwork">
                paperwork
              </span>{' '}
            </span>
          </h2>

          <p className="aiPitch__sub font-pp-right absolute bottom-[-2.6rem] left-[-1rem] m-0 rounded-[0.5rem] border border-solid border-[#f4f4f4] bg-[#040404] px-[2rem] py-[1rem] text-[2.5rem] uppercase text-[#f4f4f4] mob:bottom-[-2.5rem] mob:left-[-0.5rem] mob:px-[1.6rem] mob:py-[0.8rem] mob:text-[1.6rem]">
            Yet behind the desk
          </p>
        </div>
      </div>

      <div className="aiPitch__right relative z-[2] ml-auto flex w-[52.8rem] flex-col gap-[1.5rem] pt-[20rem] mob:w-full mob:px-0 mob:pt-0 mob:pb-[8rem]">
        <div
          className="aiPitch__canvas relative mb-[10rem] h-[40rem] w-full pointer-events-none mob:absolute mob:top-[20rem] mob:right-0 mob:z-[-1] mob:mb-0 mob:h-[20rem] mob:w-[20rem]"
          id="hearts-canvas"
          ref={canvasRef}
          data-hearts-mode="random"
          data-hearts-src="/images/ai_heart.svg"
        />

        <div
          className="aiPitch__cards"
          ref={cardsRef}
          data-scroll-active-group=""
        >
          {CARDS.map((card, i) => {
            const active = i === activeIdx
            return (
              <div
                key={card.label}
                className={`aiPitch__card group relative mb-[2rem] min-h-[19rem] rounded-[1rem] border border-solid border-white/20 bg-[#040404] pt-[2.8rem] pr-[2.6rem] pb-[4.3rem] pl-[14.5rem] mob:mb-[1rem] mob:min-h-[12rem] mob:pt-[1.8rem] mob:pr-[2.5rem] mob:pb-[2.6rem] mob:pl-[10rem] ${active ? 'active' : ''
                  }`}
                data-scroll-active-item=""
              >
                <span
                  className={`aiPitch__cardNum font-pp-right absolute top-0 left-0 rounded-br-[1rem] border border-t-0 border-l-0 border-solid border-white/20 px-[0.8rem] py-[0.8rem] text-[1.3rem] leading-none bg-gradient-to-b from-[#b15af8] to-[#ff8951] bg-clip-text transition-[color,opacity] duration-[400ms] ease-in-out ${active ? 'text-transparent opacity-100' : 'text-[#f4f4f4]'
                    }`}
                >
                  {`0${i + 1}`}
                </span>

                <div className="aiPitch__cardIcon absolute top-[2rem] left-[4.5rem] flex h-[8rem] w-[8rem] items-center justify-center mob:top-[1.5rem] mob:left-[3rem] mob:h-[6rem] mob:w-[6rem]">
                  <img
                    src={card.icon}
                    alt=""
                    className={`h-full w-full object-contain transition-opacity duration-[400ms] ease-in-out ${active ? 'opacity-0' : 'opacity-50'
                      }`}
                  />
                  <img
                    src={card.iconGrad}
                    alt=""
                    className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-[400ms] ease-in-out ${active ? 'opacity-100' : 'opacity-0'
                      }`}
                  />
                </div>

                <h3
                  className={`aiPitch__cardLabel font-pp-right m-0 text-[4.5rem] leading-[0.9] uppercase bg-gradient-to-b from-[#b15af8] to-[#ff8951] bg-clip-text transition-[color,opacity] duration-[400ms] ease-in-out mob:text-[3rem] ${active
                      ? 'text-transparent opacity-100'
                      : 'text-[#f4f4f4] opacity-25'
                    }`}
                >
                  {card.label}
                </h3>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default AiPitch
