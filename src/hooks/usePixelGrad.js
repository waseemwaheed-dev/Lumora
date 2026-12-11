import { useEffect } from 'react'
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
function smoothstep(t) {
  t = Math.min(1, Math.max(0, t))
  return t * t * (3 - 2 * t)
}

function cellNoise(col, row) {
  let h = Math.imul(374761393 ^ col, 1000003) ^ Math.imul(668265263 ^ row, 1000033)
  h ^= h >>> 13
  h = Math.imul(h, 1274126177)
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}

function getCellFactor(y, section, viewportH) {
  const { top, height, fade, remPx } = section
  const fadePx = fade * remPx
  if (y <= top || top + height <= y) return 0
  const enter = (y - top) / fadePx
  if (enter < 1) return smoothstep(enter)
  const exit = (top + height - y) / fadePx
  if (exit < 1) return smoothstep(exit)
  return 1
}

function getOpacity(sections, scrollTop, viewportH, remPx) {
  let max = 0
  for (const section of sections) {
    if (!section.el?.isConnected) continue
    const { top, height, fade } = section
    if (scrollTop + viewportH < top || scrollTop > top + height) continue

    const o = viewportH + scrollTop - top
    const a = fade * remPx
    const s = viewportH + a
    let l
    if (o < s) l = (2 * o) / s
    else if (o > height - a) l = (2 * (height + viewportH - o)) / s
    else l = 2

    max = Math.max(max, Math.min(2, Math.max(0, l)))
  }
  return max
}

export function usePixelGrad(sectionRef, fade = 100) {
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    let canvas = document.getElementById('pixel-grad-canvas')
    if (!canvas) {
      canvas = document.createElement('canvas')
      canvas.id = 'pixel-grad-canvas'
      Object.assign(canvas.style, {
        position: 'absolute',
        top: '0',
        left: '0', 
        width: '100%',
        height: '0',
        pointerEvents: 'none',
        display: 'block',
        zIndex: '0',
      })
      document.body.appendChild(canvas)
    }

    const ctx = canvas.getContext('2d')
    const section = { el, fade, top: 0, height: 0, remPx: 10 }
    const sections = [section]

    let cellSize = window.innerWidth / 16
    let cssOffsetX = 0
    let cssOffsetY = 0
    let cellW = cellSize
    let cellH = cellSize * 0.9988
    let cols = Math.ceil(window.innerWidth / cellW) + 2
    let canvasTop = 0
    let lastDrawn = -1
    let lastScrollTop = 0
    let isMobile = window.matchMedia(
      '(orientation: portrait) and (max-width: 800px), (orientation: landscape) and (max-width: 1200px) and (max-height: 600px)',
    ).matches

    const readGridMetrics = () => {
      isMobile = window.matchMedia(
        '(orientation: portrait) and (max-width: 800px), (orientation: landscape) and (max-width: 1200px) and (max-height: 600px)',
      ).matches
      cellSize = isMobile ? window.innerWidth / 5.3 : window.innerWidth / 16
      cssOffsetX = isMobile ? -0.85 * cellSize : 0
      cssOffsetY = 0
      cellW = cellSize
      cellH = cellSize * (isMobile ? 0.996 : 0.9988)
      cols = Math.ceil(window.innerWidth / cellW) + 2
    }
  
    const updateBounds = () => {
      section.remPx =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
      section.top = el.offsetTop
      section.height = el.offsetHeight
    }

    const layoutCanvas = () => {
      updateBounds()
      const top = section.top
      const bottom = section.top + section.height
      if (bottom <= top) {
        canvas.style.height = '0px'
        canvas.height = 0
        return
      }
      canvasTop = Math.floor(top - cellH)
      const h = Math.ceil(bottom + cellH) - canvasTop
      canvas.style.top = `${canvasTop}px`
      canvas.style.height = `${h}px`
      canvas.width = window.innerWidth
      canvas.height = h
      lastDrawn = -1
    }

    const makeGradient = (scrollTop, viewportH) => {
      const g = ctx.createLinearGradient(0, scrollTop - canvasTop, 0, scrollTop + viewportH - canvasTop)
      g.addColorStop(0, '#B15AF8')
      g.addColorStop(1, '#FF8951')
      return g
    }

    const drawProgress = (progress) => {
      const w = canvas.width
      const h = canvas.height
      if (!w || !h) return
      if (progress <= 0) {
        ctx.clearRect(0, 0, w, h)
        return
      }

      const scrollTop = window.scrollY
      const viewportH = window.innerHeight
      const pad = 2 * cellH
      const rowStart = Math.floor((scrollTop - pad - cssOffsetY) / cellH)
      const rowEnd = Math.floor((scrollTop + viewportH + pad - cssOffsetY) / cellH)
      const y0 = Math.max(0, Math.round(cssOffsetY + rowStart * cellH - canvasTop))
      const y1 = Math.min(h, Math.round(cssOffsetY + (rowEnd + 1) * cellH - canvasTop))
      if (y1 <= y0) return

      ctx.clearRect(0, y0, w, y1 - y0)
      const noiseMix = isMobile ? 0.7 : 0.4
      ctx.beginPath()

      for (let row = rowStart; row <= rowEnd; row++) {
        const rowY = cssOffsetY + row * cellH
        const topPx = Math.round(rowY - canvasTop)
        const bottomPx = Math.round(rowY + cellH - canvasTop)
        if (bottomPx <= 0 || topPx >= h) continue

        const centerY = rowY + 0.5 * cellH
        let factor = 0
        for (const s of sections) {
          if (s.el?.isConnected) {
            factor = Math.max(factor, getCellFactor(centerY, s, viewportH))
          }
        }
        if (factor <= 0) continue

        const threshold = progress * factor
        for (let col = 0; col < cols; col++) {
          const x = cssOffsetX + col * cellW
          const edge =
            (1 - Math.max(0, 1 - Math.abs((x + 0.5 * cellW - 0.5 * w) / (0.5 * w)))) *
              (1 - noiseMix) +
            cellNoise(col, row) * noiseMix
          if (edge < threshold) {
            ctx.rect(Math.round(x), topPx, Math.round(x + cellW) - Math.round(x), bottomPx - topPx)
          }
        }
      }

      ctx.fillStyle = makeGradient(scrollTop, viewportH)
      ctx.fill()
    }

    const render = () => {
      updateBounds()
      const remPx =
        parseFloat(getComputedStyle(document.documentElement).fontSize) || 10
      section.remPx = remPx
      const opacity = getOpacity(sections, window.scrollY, window.innerHeight, remPx)
      if (opacity <= 0 && lastDrawn <= 0) return
      if (
        Math.abs(opacity - lastDrawn) < 0.002 &&
        Math.round(window.scrollY) === Math.round(lastScrollTop)
      ) {
        return
      }
      lastDrawn = opacity
      lastScrollTop = window.scrollY
      drawProgress(opacity)
    }

    readGridMetrics()
    layoutCanvas()

    let raf = 0
    const tick = () => {
      render()
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onResize = () => {
      readGridMetrics()
      layoutCanvas()
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      canvas.style.height = '0px'
      canvas.height = 0
      ctx.clearRect (0, 0, canvas.width, canvas.height)
    }
  }, [sectionRef, fade])
}

export { easeOutCubic }
