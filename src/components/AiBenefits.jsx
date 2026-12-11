import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { easeOutCubic, usePixelGrad } from '../hooks/usePixelGrad'

const WORD =
  'h-word inline-block [transform-style:preserve-3d] will-change-transform'

const LINE =
  'h-line relative block overflow-hidden [perspective:200vw] [transform-style:preserve-3d] px-[5rem] -mx-[5rem]'

const AI_TEXT =
  'aiText relative font-pp-right text-center uppercase w-full block ' +
  'before:content-[attr(data-content)] before:absolute before:top-[0.5rem] before:left-0 before:w-full before:text-center before:text-[#ff622b] before:-z-[1] before:blur-[0.5rem] before:scale-x-[1.01] ' +
  'after:content-[attr(data-content)] after:absolute after:top-[1rem] after:left-0 after:w-full after:text-center after:text-[#b15af8] after:-z-[2] after:blur-[1rem] after:scale-x-[1.02] ' +
  'mob:before:top-[0.25rem] mob:before:blur-[0.25rem] ' +
  'mob:after:top-[0.5rem] mob:after:blur-[0.5rem]'

const STATEMENTS = [
  'Busywork Handled',
  'Calendar Filled',
  'Running 24/7',
]

const easeInCubic = (t) => t * t * t

function isMobileViewport() {
  return window.matchMedia(
    '(orientation: portrait) and (max-width: 800px), (orientation: landscape) and (max-width: 1200px) and (max-height: 600px)',
  ).matches
}

function AiBenefits() {
  const sectionRef = useRef(null)
  const introRef = useRef(null)
  const statementsWrapRef = useRef(null)
  const itemRefs = useRef([])
  const animatedRef = useRef(false)

  usePixelGrad(sectionRef, 100)

  useEffect(() => {
    const root = introRef.current
    if (!root) return

    const heading = root.querySelector('.h-anim')
    const words = root.querySelectorAll('.h-word')

    gsap.set(heading, { opacity: 0 })
    gsap.set(words, {
      yPercent: 75,
      rotateX: -88,
      transformOrigin: '50% 75%',
      transformPerspective: 800,
    })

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
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) play()
      },
      { threshold: 0.15 },
    )
    io.observe(root)

    return () => {
      io.disconnect()
      gsap.killTweensOf([heading, words])
    }
  }, [])

  useEffect(() => {
    const wrap = statementsWrapRef.current
    if (!wrap) return

    let raf = 0

    const tick = () => {
      if (isMobileViewport()) {
        itemRefs.current.forEach((el) => {
          if (!el) return
          el.style.transform = 'none'
          el.style.opacity = '1'
        })
        raf = requestAnimationFrame(tick)
        return
      }

      const remPx =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
      const step = 80 * remPx
      const rect = wrap.getBoundingClientRect()
      const h = -rect.top

      itemRefs.current.forEach((el, index) => {
        if (!el) return
        const u = Math.max(0, Math.min(1, (h - index * step) / step))
        const z = 130 * u - 80
        const opacity =
          u < 0.4
            ? easeOutCubic(u / 0.4)
            : u < 0.6
              ? 1
              : 1 - easeInCubic((u - 0.6) / 0.4)
        el.style.transform = `translate3d(0, 0, ${z.toFixed(2)}rem)`
        el.style.opacity = opacity.toFixed(4)
      })

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section
      ref={sectionRef}
      className="aiBenefits relative z-[1] -mt-[16rem] -mb-[20rem] bg-transparent text-center text-[#f4f4f4] mob:-mt-[30rem] mob:mb-0"
      id="ai-benefits"
      data-pixel-grad=""
      data-pixel-grad-fade="100"
    >
      <div className="aiBenefits__fadeZone aiBenefits__fadeZone--top pointer-events-none h-[70rem] mob:h-[85rem]" />

      <div className="aiBenefits__intro mx-auto scroll" ref={introRef}>
        <h2
          className="aiBenefits__introHeading h-anim font-pp-right m-0 mb-[2.5rem] text-[14rem] leading-[0.9] font-bold uppercase mob:mb-[2rem] mob:text-[6rem]"
          data-spanner="h-word"
        >
          <span className={LINE}>
            <span className={WORD} data-i="1" data-content="Here’s">
              Here’s
            </span>{' '}
          </span>
          <span className={LINE}>
            <span className={WORD} data-i="1" data-content="a">
              a
            </span>{' '}
            <span className={WORD} data-i="2" data-content="simpler">
              simpler
            </span>{' '}
          </span>
          <span className={LINE}>
            <span className={WORD} data-i="1" data-content="way">
              way
            </span>{' '}
          </span>
        </h2>

        <p className="aiBenefits__introSub m-0 text-[2rem] mob:text-[1.4rem]">
          with Lumora AI
        </p>
      </div>

      <div
        className="aiBenefits__statements relative mb-[-16rem] h-[calc(100vh+220rem)] mob:mt-[10rem] mob:mb-0 mob:h-auto"
        id="ai-benefits-statements"
        ref={statementsWrapRef}
        data-swooping-text=""
      >
        <div
          className="aiBenefits__statementsStage pointer-events-none sticky top-0 -mt-[30vh] flex h-screen items-center justify-center overflow-hidden [perspective:200rem] mob:relative mob:mt-0 mob:h-auto mob:flex-col mob:gap-[10rem] mob:overflow-visible mob:[perspective:none]"
          data-swooping-stage=""
        >
          {STATEMENTS.map((text, i) => (
            <div
              key={text}
              ref={(el) => {
                itemRefs.current[i] = el
              }}
              className="aiBenefits__statement absolute inset-0 flex items-center justify-center opacity-0 will-change-[transform,opacity] mob:relative mob:inset-auto mob:opacity-100 mob:will-change-auto"
              data-swooping-item=""
              style={{ transform: 'translate3d(0px, 0px, -80rem)', opacity: 0 }}
            >
              <span
                className={`aiBenefits__statementText ${AI_TEXT} text-[16rem] leading-[0.85] !opacity-100 !transition-none mob:text-[6rem]`}
                  data-content={text}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="aiBenefits__fadeZone aiBenefits__fadeZone--bottom pointer-events-none h-[70rem] mob:h-[20rem]" />
    </section>
  )
}

export default AiBenefits
