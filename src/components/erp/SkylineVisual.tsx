import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function SkylineSvgFallback() {
  return (
      <svg className="erp-visual-media" viewBox="0 0 560 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Modern glass skyscrapers rising into a blue sky">
        <defs>
          <linearGradient id="erpSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a8d4ee" />
            <stop offset=".45" stopColor="#7ab9e2" />
            <stop offset="1" stopColor="#5aa3d6" />
          </linearGradient>
          <linearGradient id="erpGlassA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#0c3b66" />
            <stop offset=".5" stopColor="#155a92" />
            <stop offset="1" stopColor="#0a3157" />
          </linearGradient>
          <linearGradient id="erpGlassB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#1a6dab" />
            <stop offset=".55" stopColor="#2f8bc9" />
            <stop offset="1" stopColor="#11507f" />
          </linearGradient>
          <linearGradient id="erpGlassC" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#082747" />
            <stop offset=".6" stopColor="#0f4c7d" />
            <stop offset="1" stopColor="#06203a" />
          </linearGradient>
          <linearGradient id="erpShine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <pattern id="erpWin" width="16" height="14" patternUnits="userSpaceOnUse">
            <rect x="1.5" y="2" width="12" height="10" rx="1" fill="#0d4f83" opacity=".85" />
            <rect x="1.5" y="2" width="12" height="4" rx="1" fill="#cfe8f7" opacity=".35" />
          </pattern>
          <pattern id="erpWinDark" width="16" height="14" patternUnits="userSpaceOnUse">
            <rect x="1.5" y="2" width="12" height="10" rx="1" fill="#06253f" opacity=".9" />
            <rect x="1.5" y="2" width="12" height="4" rx="1" fill="#9fd2ee" opacity=".22" />
          </pattern>
          <radialGradient id="erpSun" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#fff8e0" />
            <stop offset=".35" stopColor="#ffe9a8" stopOpacity=".9" />
            <stop offset="1" stopColor="#ffe9a8" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* sky */}
        <rect width="560" height="420" fill="url(#erpSky)" />
        <ellipse cx="470" cy="120" rx="130" ry="110" fill="url(#erpSun)" />

        {/* clouds */}
        <g fill="#e8f4fc" opacity=".75">
          <ellipse cx="90" cy="60" rx="60" ry="14" />
          <ellipse cx="150" cy="74" rx="44" ry="10" />
          <ellipse cx="330" cy="44" rx="52" ry="11" />
          <ellipse cx="60" cy="120" rx="36" ry="8" opacity=".55" />
        </g>

        {/* far-left small tower */}
        <g>
          <rect x="118" y="196" width="74" height="224" fill="url(#erpGlassB)" />
          <rect x="118" y="196" width="74" height="224" fill="url(#erpWin)" opacity=".55" />
          <polygon points="118,196 192,196 178,180 132,180" fill="#155a92" />
        </g>

        {/* mid tower, angled crown */}
        <g>
          <polygon points="205,150 305,150 305,420 205,420" fill="url(#erpGlassA)" />
          <polygon points="205,150 305,150 305,420 205,420" fill="url(#erpWin)" opacity=".6" />
          <polygon points="205,150 305,150 288,128 222,128" fill="#0a3157" />
          <polygon points="205,150 255,150 255,420 205,420" fill="url(#erpShine)" opacity=".4" />
        </g>

        {/* tall rear tower */}
        <g>
          <rect x="315" y="70" width="86" height="350" fill="url(#erpGlassC)" />
          <rect x="315" y="70" width="86" height="350" fill="url(#erpWinDark)" opacity=".7" />
          <rect x="312" y="62" width="92" height="8" fill="#04182d" />
        </g>

        {/* front-right hero tower with sun flare */}
        <g>
          <rect x="404" y="16" width="120" height="404" fill="url(#erpGlassB)" />
          <rect x="404" y="16" width="120" height="404" fill="url(#erpWin)" opacity=".65" />
          <polygon points="404,16 524,16 524,420 464,420" fill="url(#erpShine)" opacity=".5" />
          <rect x="400" y="8" width="128" height="8" fill="#0a3157" />
          <line x1="524" y1="16" x2="524" y2="420" stroke="#083055" strokeWidth="2" />
        </g>

        {/* sun flare over towers */}
        <circle cx="505" cy="88" r="46" fill="url(#erpSun)" />
        <circle cx="505" cy="88" r="7" fill="#fffdf2" />
        <g stroke="#fffdf2" strokeWidth="2" opacity=".8">
          <line x1="505" y1="70" x2="505" y2="54" />
          <line x1="505" y1="106" x2="505" y2="122" />
          <line x1="487" y1="88" x2="471" y2="88" />
          <line x1="523" y1="88" x2="539" y2="88" />
        </g>
      </svg>
  )
}

export default function SkylineVisual() {
  const [imageFailed, setImageFailed] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion || !ref.current) return
    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => {
      gsap.fromTo('.erp-visual-media', { yPercent: -7 }, {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, ref)
    return () => context.revert()
  }, [reducedMotion, imageFailed])

  return (
    <div ref={ref} className="erp-visual">
      {imageFailed ? (
        <SkylineSvgFallback />
      ) : (
        <img
          className="erp-visual-media"
          src="/images/inforverse-erp-building-high-resolution.webp"
          alt="Modern glass skyscrapers rising into a blue sky"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      )}
    </div>
  )
}
