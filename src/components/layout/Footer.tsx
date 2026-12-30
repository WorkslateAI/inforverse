import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import DottedWordmark from '../footer/DottedWordmark'
import FooterNavigation from '../footer/FooterNavigation'
import FooterSocialLinks from '../footer/FooterSocialLinks'
import { footerCopyright } from '../footer/footer-content'

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const footer = footerRef.current
    if (reducedMotion || !footer) return

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>('.footer-wordmark-letter')
      gsap.fromTo(
        letters,
        { autoAlpha: 0, scale: 0.94, y: 8 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.075,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        },
      )
    }, footer)

    return () => context.revert()
  }, [reducedMotion])

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-utility">
        <p className="footer-eyebrow">INFORVERSE / CONNECTED POSSIBILITY</p>
        <div className="footer-utility-content">
          <FooterNavigation />
          <FooterSocialLinks />
        </div>
      </div>
      <DottedWordmark />
      <div className="footer-meta">
        <span>{footerCopyright}</span>
        <span>Enterprise solutions, orchestrated.</span>
      </div>
    </footer>
  )
}
