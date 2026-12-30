import { useEffect, useState, type ComponentType } from 'react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { footerWordmark } from './footer-content'

type ParticleRendererProps = { text: string }

export default function DottedWordmark() {
  const reducedMotion = useReducedMotion()
  const [stage, setStage] = useState<HTMLDivElement | null>(null)
  const [ParticleRenderer, setParticleRenderer] = useState<ComponentType<ParticleRendererProps> | null>(
    null,
  )

  useEffect(() => {
    if (
      reducedMotion ||
      footerWordmark.visualMode !== 'animated' ||
      !stage ||
      !('IntersectionObserver' in window)
    ) return

    let active = true
    let importStarted = false
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || importStarted) return
        importStarted = true
        observer.disconnect()
        import('./ParticleTextAnimation')
          .then((module) => {
            if (active) setParticleRenderer(() => module.default)
          })
          .catch((error: unknown) => {
            if (active) console.warn('Footer particle enhancement could not be loaded.', error)
          })
      },
      { rootMargin: '240px 0px' },
    )
    observer.observe(stage)

    return () => {
      active = false
      observer.disconnect()
    }
  }, [reducedMotion, stage])

  return (
    <div
      className="footer-wordmark-stage"
      ref={setStage}
      role="img"
      aria-label={footerWordmark.accessibleName}
    >
      <span className="footer-wordmark" aria-hidden="true">
        {Array.from(footerWordmark.text).map((letter, index) => (
          <span className="footer-wordmark-letter" key={`${letter}-${index}`}>
            {letter}
          </span>
        ))}
      </span>
      {!reducedMotion && ParticleRenderer ? <ParticleRenderer text={footerWordmark.text} /> : null}
    </div>
  )
}
