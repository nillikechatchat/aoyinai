'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import styles from './SkyMotion.module.css'
import { useI18n } from '@/lib/i18n/provider'

/** 只在指针、滚动位置改变时申请下一帧，停稳后不让整幅插画持续重绘。 */
function trackScene(hero: HTMLElement, paused: boolean) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const desktop = window.matchMedia('(min-width: 1000px) and (hover: hover) and (pointer: fine)')
  let visible = true
  let frame = 0
  let x = 0, y = 0, aimX = 0, aimY = 0, scroll = 0
  let tracking = false

  function move() {
    const dx = aimX - x
    const dy = aimY + scroll - y
    x += dx * .12
    y += dy * .12
    hero.style.setProperty('--sky-x', `${x.toFixed(2)}px`)
    hero.style.setProperty('--sky-y', `${y.toFixed(2)}px`)
    frame = Math.abs(dx) + Math.abs(dy) > .035 ? requestAnimationFrame(move) : 0
  }

  function schedule() {
    if (!frame && tracking) frame = requestAnimationFrame(move)
  }

  function onPointer(event: PointerEvent) {
    if (event.pointerType === 'touch') return
    aimX = (event.clientX / window.innerWidth - .5) * -13
    aimY = (event.clientY / window.innerHeight - .5) * -5
    schedule()
  }

  function center() {
    aimX = aimY = 0
    schedule()
  }

  function onScroll() {
    scroll = Math.min(2, Math.max(0, -hero.getBoundingClientRect().top / hero.offsetHeight * 4))
    schedule()
  }

  function stop() {
    tracking = false
    cancelAnimationFrame(frame)
    frame = 0
    hero.removeEventListener('pointermove', onPointer)
    hero.removeEventListener('pointerleave', center)
    window.removeEventListener('scroll', onScroll)
    hero.style.removeProperty('--sky-x')
    hero.style.removeProperty('--sky-y')
    x = y = aimX = aimY = scroll = 0
  }

  function sync() {
    const still = paused || reduced.matches || !visible || document.hidden
    if (still) hero.dataset.still = 'true'
    else delete hero.dataset.still
    if (still || !desktop.matches) return stop()
    if (tracking) return
    tracking = true
    hero.addEventListener('pointermove', onPointer, { passive: true })
    hero.addEventListener('pointerleave', center)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  observer.observe(hero)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  desktop.addEventListener('change', sync)
  sync()
  return () => {
    stop()
    observer.disconnect()
    document.removeEventListener('visibilitychange', sync)
    reduced.removeEventListener('change', sync)
    desktop.removeEventListener('change', sync)
    delete hero.dataset.still
  }
}

/** 环境光和水流与底图共用一个坐标系，交互按钮单独处在可点击的前景。 */
export function SkyMotion() {
  const { t } = useI18n()
  const layer = useRef<HTMLDivElement>(null)
  const [paused, setPaused] = useState(false)
  const label = paused ? t('motionResume') : t('motionPause')
  const Icon = paused ? Play : Pause

  useEffect(() => {
    const hero = layer.current?.closest<HTMLElement>('.sky-hero')
    if (hero) return trackScene(hero, paused)
  }, [paused])

  return (
    <>
      <div ref={layer} className={`sky-motion ${styles.layer}`} aria-hidden="true">
        <i className={styles.portal} />
        <i className={styles.starlight} />
        <i className={styles.mist} />
        <i className={styles.spray} />
        <div className={styles.falls}><i /><i /><i /><i /></div>
        <div className={styles.lanterns}><i /><i /><i /><i /></div>
        <div className={styles.embers}><i /><i /><i /></div>
      </div>
      <button type="button" className={styles.toggle} aria-label={label} title={label}
        onClick={() => setPaused(value => !value)}>
        <Icon size={16} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />
      </button>
    </>
  )
}
