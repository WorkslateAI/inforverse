import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import {
  ArrowRight,
  ChevronDown,
  CloudUpload,
  Database,
  Droplets,
  Menu,
  RefreshCw,
  Route,
  ScanLine,
  Settings,
  ShieldCheck,
  WalletCards,
  X,
} from 'lucide-react'
import {
  architectureComponents,
  digitalServices,
  erpServices,
  faqItems,
  headerContactAction,
  heroContent,
  heroPrimaryAction,
  navigation,
  type HeaderDestination,
} from './content/site'
import { useActiveSection } from './hooks/useActiveSection'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useAnimationCleanup } from './hooks/useAnimationCleanup'
import Footer from './components/layout/Footer'
import ConnectedWorldVisual from './components/hero/ConnectedWorldVisual'
import SkylineVisual from './components/erp/SkylineVisual'

const serviceIcons = {
  settings: Settings,
  refresh: RefreshCw,
  upload: CloudUpload,
  database: Database,
  shield: ShieldCheck,
  wallet: WalletCards,
  droplets: Droplets,
  route: Route,
  scan: ScanLine,
}

function Header() {
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const active = useActiveSection(['home', 'services', 'solutions', 'about', 'insights', 'contact'])

  useEffect(() => {
    const updatePosition = () => setAtTop(window.scrollY < 32)
    updatePosition()
    window.addEventListener('scroll', updatePosition, { passive: true })
    return () => window.removeEventListener('scroll', updatePosition)
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  return (
    <header className={atTop ? 'site-header at-home' : 'site-header'}>
      <a className="brand" href="#home" aria-label="INFORVERSE home">
        <img src="/images/inforverse-logo.webp" alt="" width="195" height="87" />
        <span className="sr-only">INFORVERSE</span>
      </a>
      <button
        className="menu-button"
        type="button"
        aria-expanded={open}
        aria-controls="primary-navigation"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="primary-navigation" className={open ? 'nav open' : 'nav'} aria-label="Primary navigation">
        {navigation.map((item) => {
          const id = item.destination.slice(1)
          const destination: HeaderDestination = { ...item, active: active === id }
          return (
            <a
              key={item.label}
              href={item.destination}
              className={destination.active ? 'active' : undefined}
              aria-current={destination.active ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          )
        })}
        <a
          className={`header-contact ${headerContactAction.role}`}
          href={headerContactAction.destination}
          aria-current={active === 'contact' ? 'page' : undefined}
          onClick={() => setOpen(false)}
        >
          {headerContactAction.label} <ArrowRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  const phraseStart = heroContent.headline.indexOf(heroContent.emphasizedPhrase)
  const headlineBefore = heroContent.headline.slice(0, phraseStart)
  const firstLineEnd = headlineBefore.indexOf(' ')
  const headlineAfter = heroContent.headline.slice(phraseStart + heroContent.emphasizedPhrase.length)

  return (
    <section id="home" className="hero section" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-layout">
        <div className="hero-content">
          <p className="eyebrow">{heroContent.brandStatement}</p>
          <h1 id="hero-title">
            <span className="hero-headline-line">{headlineBefore.slice(0, firstLineEnd)}</span>{' '}
            <span className="hero-headline-line">{headlineBefore.slice(firstLineEnd).trim()}</span>{' '}
            <span className="hero-headline-line hero-emphasis">{heroContent.emphasizedPhrase}</span>
            {headlineAfter}
          </h1>
          <p className="hero-copy">{heroContent.supportingCopy}</p>
          <div className="hero-actions">
            <a
              className={`button button-primary ${heroPrimaryAction.role}`}
              href={heroPrimaryAction.destination}
            >
              {heroPrimaryAction.label} <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
        <ConnectedWorldVisual />
      </div>
      <a className="scroll-cue" href="#services">
        <span>Scroll</span>
        <span className="scroll-mouse" aria-hidden="true" />
      </a>
    </section>
  )
}

function ERPSupport() {
  return (
    <section id="services" className="services section" aria-labelledby="services-title">
      <div className="erp-layout">
        <div className="erp-copy">
          <p className="kicker">ERP Support</p>
          <h2 id="services-title">Optimize. Evolve. Grow.</h2>
          <p>Comprehensive ERP support to keep your enterprise agile and efficient.</p>
          <a className="erp-learn-more" href="#solutions">
            Learn More <ArrowRight aria-hidden="true" />
          </a>
        </div>
        <div className="service-list">
          {erpServices.map((service) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons]
            return (
              <article className="service-row" key={service.name}>
                <div className="service-icon"><Icon aria-hidden="true" /></div>
                <div>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            )
          })}
        </div>
        <SkylineVisual />
      </div>
    </section>
  )
}

function DigitalAssets() {
  return (
    <section id="solutions" className="digital section" aria-labelledby="digital-title">
      <div className="section-heading light">
        <p className="kicker">02 / DIGITAL ASSET ORCHESTRATION</p>
        <h2 id="digital-title">Powering the Next Era of Digital Finance</h2>
        <p>End-to-end orchestration for wallets, liquidity, settlement, and reconciliation of digital assets.</p>
      </div>
      <div className="digital-grid">
        {digitalServices.map((service, index) => {
          const Icon = serviceIcons[service.icon as keyof typeof serviceIcons]
          return (
            <article className="digital-card" key={service.name}>
              <span className="card-number">0{index + 1}</span>
              <Icon className="card-icon" aria-hidden="true" />
              <h3>{service.name}</h3>
              <p>{service.description}</p>
              <span className="card-line" aria-hidden="true" />
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Architecture() {
  return (
    <section id="architecture" className="architecture section" aria-labelledby="architecture-title">
      <div className="section-heading">
        <p className="kicker">03 / ORCHESTRATION ARCHITECTURE</p>
        <h2 id="architecture-title">One Connected Control Layer</h2>
        <p>Enterprise systems connect through a unified orchestration layer, from transaction control to audit evidence.</p>
      </div>
      <div className="architecture-flow">
        {architectureComponents.map((item, index) => (
          <div className="architecture-node" key={item.name}>
            <span className="node-index">0{index + 1}</span>
            <div>
              <h3>{item.name}</h3>
              <p>{item.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about section" aria-labelledby="about-title">
      <div className="about-copy">
        <p className="kicker">04 / WHY INFORVERSE</p>
        <h2 id="about-title">Enterprise Thinking.<br />Connected Execution.</h2>
        <p>INFORVERSE brings enterprise expertise, delivery discipline, scalable architecture, and innovation to complex technology environments.</p>
      </div>
      <div className="about-points">
        {[
          ['Enterprise expertise', 'Structured delivery aligned to complex operational requirements.'],
          ['Scalable foundation', 'Architecture designed to adapt across systems and evolving demands.'],
          ['Innovation with control', 'Modern capabilities introduced with clear governance and evidence.'],
        ].map(([title, copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function Credibility() {
  return (
    <section className="credibility section" aria-labelledby="credibility-title">
      <div className="section-heading">
        <p className="kicker">05 / TRUSTED COLLABORATION</p>
        <h2 id="credibility-title">Credibility</h2>
      </div>
      <div className="placeholder-grid">
        <article>
          <span className="placeholder-label">PLACEHOLDER</span>
          <h3>Verified customer testimonial</h3>
          <p>Approved customer name and quotation will appear here when supplied.</p>
        </article>
        <article>
          <span className="placeholder-label">PLACEHOLDER</span>
          <h3>Technology ecosystem</h3>
          <p>Verified partner identities and relationships will appear here when supplied.</p>
        </article>
      </div>
    </section>
  )
}

function Insights() {
  return (
    <section id="insights" className="insights section" aria-labelledby="insights-title">
      <div className="section-heading light">
        <p className="kicker">06 / INDUSTRY INSIGHTS</p>
        <h2 id="insights-title">Ideas for the Next Operating Model</h2>
      </div>
      <div className="insight-grid">
        {[
          ['ERP modernization', 'A framework for phased enterprise evolution'],
          ['Digital asset operations', 'Control across wallets, liquidity, and settlement'],
          ['Reconciliation at scale', 'Exception management and audit evidence'],
        ].map(([title, copy], index) => (
          <article key={title}>
            <span>0{index + 1}</span>
            <p className="draft-label">DRAFT ARTICLE</p>
            <h3>{title}</h3>
            <p>{copy}</p>
            <a href="#contact" title={`Read placeholder article: ${title}`}>
              Read article <ArrowRight aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

function FAQ() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id)
  return (
    <section className="faq section" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="kicker">07 / FAQ</p>
        <h2 id="faq-title">Questions, clearly answered.</h2>
      </div>
      <div className="accordion">
        {faqItems.map((item) => {
          const open = openId === item.id
          return (
            <article className={open ? 'faq-item open' : 'faq-item'} key={item.id}>
              <h3>
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`${item.id}-answer`}
                  onClick={() => setOpenId(open ? null : item.id)}
                >
                  {item.question}
                  <ChevronDown aria-hidden="true" />
                </button>
              </h3>
              <div id={`${item.id}-answer`} hidden={!open}>
                <p>{item.answer}</p>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="contact section" aria-labelledby="contact-title">
      <div className="contact-light" aria-hidden="true" />
      <p className="kicker">08 / START A CONVERSATION</p>
      <h2 id="contact-title">Let’s Build What’s Next — Together</h2>
      <p>Partner with INFORVERSE for innovative, secure, and scalable enterprise solutions.</p>
      <a className="button button-primary" href="#contact-config" aria-label="Contact us, configuration placeholder">
        Contact Us <ArrowRight aria-hidden="true" />
      </a>
      <p id="contact-config" className="contact-placeholder">
        CONTACT ROUTE PLACEHOLDER — approved contact details not yet supplied.
      </p>
    </section>
  )
}

export default function App() {
  const reducedMotion = useReducedMotion()
  useAnimationCleanup()

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true })
    let frame = 0
    const raf = (time: number) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [reducedMotion])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <ERPSupport />
        <DigitalAssets />
        <Architecture />
        <About />
        <Credibility />
        <Insights />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
