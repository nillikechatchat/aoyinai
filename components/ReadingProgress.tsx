'use client'

import { useEffect, useRef } from 'react'

export function getReadingProgress(scrollTop: number, scrollHeight: number, clientHeight: number) {
  const scrollableHeight = scrollHeight - clientHeight
  if (scrollableHeight <= 0) return 0
  return Math.min(100, Math.max(0, (scrollTop / scrollableHeight) * 100))
}

export function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    const header = document.querySelector('.site-header')
    const updateProgress = () => {
      const value = getReadingProgress(window.scrollY, document.documentElement.scrollHeight, window.innerHeight)
      bar.style.transform = 'scaleX(' + value / 100 + ')'
    }

    // 顶栏高度随断点变化；展开目录、图片加载也会改变可滚动距离。
    const resize = new ResizeObserver(() => {
      if (header) bar.style.top = header.getBoundingClientRect().height + 'px'
      updateProgress()
    })
    if (header) resize.observe(header)
    resize.observe(document.body)
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div ref={barRef} className="reader-progress" aria-hidden="true" style={{ transform: 'scaleX(0)' }} />
  )
}
