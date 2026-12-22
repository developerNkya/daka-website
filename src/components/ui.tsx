import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../config/site'
import type { PhotoAsset } from '../config/media'

export function Button({ to, children, variant = 'primary', icon, className = '' }: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'outline' | 'light' | 'quiet'
  icon?: 'right' | 'down' | 'external'
  className?: string
}) {
  const Icon = { right: ArrowRight, down: ArrowDown, external: ArrowUpRight }[icon ?? 'right']
  const label = <>{children}{icon && <Icon size={17} aria-hidden="true" />}</>
  const classes = `button button--${variant} ${className}`
  return to.startsWith('https://')
    ? <a className={classes} href={to}>{label}</a>
    : <Link className={classes} to={to} reloadDocument={['/', '/about', '/contact'].includes(to.split(/[?#]/)[0])}>{label}</Link>
}

export function RegisterButton() {
  return site.financialHub
    ? <Button to={site.financialHub} icon="external">Register Now</Button>
    : <Button to="/contact?subject=Financial%20Hub#message-form" icon="right">Get Started</Button>
}

export function Photo({ image, className = '', priority = false, sizes = '(min-width: 768px) 34vw, 100vw' }: {
  image: PhotoAsset
  className?: string
  priority?: boolean
  sizes?: string
}) {
  const [name, alt, format = 'webp'] = image
  return (
    <img className={className} src={`/media/${name}.${format}`}
      srcSet={`/media/${name}-small.${format} 480w, /media/${name}.${format} ${priority ? 1200 : 800}w`}
      sizes={sizes} alt={alt} loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
  )
}

export function MotionProvider({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation}>{children}</LazyMotion>
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return <m.div className={className} initial={reduce ? false : { y: 22, opacity: 0 }}
    whileInView={reduce ? undefined : { y: 0, opacity: 1 }}
    viewport={{ once: true, amount: 0.18, margin: '0px 0px -40px 0px' }}
    transition={{ duration: 0.58, delay, ease: 'easeOut' }}>
    {children}
  </m.div>
}

export function SectionTitle({ title, children, id }: { title: string; children?: ReactNode; id?: string }) {
  return <div className="section-title">
    <span className="section-line" aria-hidden="true" />
    <h2 id={id}>{title}</h2>
    {children && <div className="section-description">{children}</div>}
  </div>
}

export function Hero({ title, description, image, children, variant = '' }: {
  title: ReactNode; description?: string; image: PhotoAsset; children?: ReactNode; variant?: string
}) {
  return <section className={`hero hero--${variant}`}>
    <div className="hero-media">
      <Photo image={image} priority sizes="(min-width: 768px) 62vw, 100vw" />
    </div>
    <svg className="hero-curve" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="hero-navy" x2="1" y2="1">
          <stop stopColor="#082442" /><stop offset="1" stopColor="#092d46" />
        </linearGradient>
      </defs>
      <path d="M0 0H466C496 184 530 389 630 500H0Z" fill="#00B85A" />
      <path d="M0 0H444C480 194 526 396 630 500H0Z" fill="url(#hero-navy)" />
    </svg>
    <div className="container hero-inner">
      <div className="hero-copy">
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children && <div className="actions hero-actions">{children}</div>}
      </div>
    </div>
  </section>
}

export function PhotoCard({ title, description, image, to }: {
  title: string; description?: string; image: PhotoAsset; to?: string
}) {
  const contents = <>
    <div className="photo-card__image"><Photo image={image} /></div>
    <div className="photo-card__content">
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {to && <ArrowRight className="photo-card__arrow" aria-hidden="true" />}
    </div>
  </>
  return to ? <Link className="photo-card photo-card--linked" to={to}>{contents}</Link> : <article className="photo-card">{contents}</article>
}

export function Banner({ title, children, image, actions, light = false, className = '' }: {
  title: ReactNode; children?: ReactNode; image?: PhotoAsset; actions: ReactNode; light?: boolean; className?: string
}) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-4%', '4%'])
  return <aside ref={ref} className={`banner ${image ? 'banner--image' : 'banner--plain'} ${light ? 'banner--light' : ''} ${className}`}>
    {image && <m.div className="banner-media" style={reduce ? undefined : { y }}><Photo image={image} sizes="(min-width: 768px) 54vw, 100vw" /></m.div>}
    <svg className="banner-curve" preserveAspectRatio="none" viewBox="0 0 1000 300" aria-hidden="true">
      <path d="M0 0H625C552 97 555 206 453 300H0Z" fill={light ? '#dcefe7' : '#00B85A'} />
      <path d="M0 0H596C540 105 543 216 448 300H0Z" fill={light ? '#edf6f2' : '#082442'} />
    </svg>
    <div className="banner-body">
      <div><h2>{title}</h2>{children && <p>{children}</p>}</div>
      <div className="actions">{actions}</div>
    </div>
  </aside>
}

export function enquiryLink(subject: string, pathway?: string) {
  const query = new URLSearchParams({ subject })
  if (pathway) query.set('topic', pathway)
  return `/contact?${query}#message-form`
}
