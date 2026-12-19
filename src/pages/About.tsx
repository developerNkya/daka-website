import { Flag, Handshake, Layers3, Search, ShieldCheck, Target, Users, Scale } from 'lucide-react'
import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { Banner, Button, Hero, Photo, Reveal, SectionTitle, enquiryLink } from '../components/ui'
import { photos } from '../config/media'

const brands = [
  { title: 'DaKa World' },
  { title: 'DaKa Technologies Limited', description: 'Independent operating company' },
  { title: 'DaKa Fursa' },
  { title: 'Future DaKa Entities', future: true },
]

const values = [
  { title: 'Trust', icon: Handshake },
  { title: 'Transparency', icon: Search },
  { title: 'Inclusion', icon: Users },
  { title: 'Accountability', icon: Scale },
  { title: 'Ethical Trade', icon: ShieldCheck },
]

export default function About() {
  const treeRef = useRef<HTMLDivElement>(null)
  const treeVisible = useInView(treeRef, { once: true, amount: 0.35 })
  return <>
    <Hero title={<>Building a<br /> connected world<br /> of <em>opportunities.</em></>} description="About DaKa World" image={photos.about} variant="about" />
    <section className="section container">
      <div className="about-intro">
        <Reveal><SectionTitle title="Who we are"><p>DaKa World is a Tanzania-rooted commercial and opportunity ecosystem connecting people, businesses and institutions to opportunities, markets and growth across Tanzania and beyond.</p></SectionTitle></Reveal>
        <Photo className="about-intro__image" image={photos.aboutIntro} sizes="(min-width: 768px) 54vw, 100vw" />
      </div>
      <div className="grid-two mission-grid">
        <Reveal className="icon-card"><div className="icon-tile"><Target aria-hidden="true" /></div><div><h3>Mission</h3><p>Make opportunities easier to discover and connect people with trusted counterparties.</p></div></Reveal>
        <Reveal className="icon-card" delay={0.08}><div className="icon-tile"><Flag aria-hidden="true" /></div><div><h3>Vision</h3><p>Build a global network where businesses of every size can reach markets and access opportunities.</p></div></Reveal>
      </div>
    </section>
    <section className="section section--mint" id="our-ecosystem">
      <div className="container">
        <SectionTitle title="Our ecosystem"><p>A coordinated group of brands that helps businesses trade, invest and grow.</p></SectionTitle>
        <div ref={treeRef}><Reveal className={`brand-tree ${treeVisible ? 'brand-tree--visible' : ''}`}>
          <div className="brand-node brand-node--root"><img src="/media/mark.png" alt="" /><div><strong>Da<em>Ka</em></strong><small>Master Brand</small></div></div>
          <ul>
            {brands.map(({ title, description, future }) => <li key={title}>
              <div className="brand-node">
                {future ? <Layers3 aria-hidden="true" /> : <img src="/media/mark.png" alt="" />}
                <div><strong>{title}</strong>{description && <small>{description}</small>}</div>
              </div>
            </li>)}
          </ul>
        </Reveal></div>
      </div>
    </section>
    <section className="section container">
      <SectionTitle title="Our values" />
      <div className="values-grid">{values.map(({ title, icon: Icon }, index) => <Reveal key={title} delay={index * 0.14}><Icon aria-hidden="true" /><h3>{title}</h3></Reveal>)}</div>
    </section>
    <section className="section section--compact container">
      <Banner className="banner--about" title={<>Let’s build opportunities <em>together.</em></>} image={photos.aboutPartnership}
        actions={<Button to={enquiryLink('Business Partnerships')} icon="right">Contact Us</Button>}>
        We aim to give more businesses access to markets and explore new partnerships in technology, trade and healthcare.
      </Banner>
    </section>
  </>
}
