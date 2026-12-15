import { useEffect, useState } from 'react'

function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

export function use3DCapability() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  )
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )
  const [webglAvailable] = useState(detectWebGL)

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mqDesktop = window.matchMedia('(min-width: 768px)')

    const onMotion = () => setReducedMotion(mqMotion.matches)
    const onDesktop = () => setIsDesktop(mqDesktop.matches)

    mqMotion.addEventListener('change', onMotion)
    mqDesktop.addEventListener('change', onDesktop)
    return () => {
      mqMotion.removeEventListener('change', onMotion)
      mqDesktop.removeEventListener('change', onDesktop)
    }
  }, [])

  return {
    reducedMotion,
    isDesktop,
    webglAvailable,
    canRender3D: webglAvailable && !reducedMotion,
  }
}
