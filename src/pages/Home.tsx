import { Activity, ArrowRight, ChartNoAxesColumnIncreasing, Coins, Handshake, Laptop, ShoppingCart } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Banner, Button, Hero, PhotoCard, Reveal, SectionTitle, enquiryLink } from '../components/ui'
import { photos } from '../config/media'
import { site } from '../config/site'

const priorities = [
  { title: 'Procurement & Supply Chains', description: 'Reliable sourcing, supplier access and efficient supply solutions.', image: photos.warehouse, to: enquiryLink('General Enquiries', 'Procurement and supply chains') },
  { title: 'International Trade', description: 'Connect to regional and global markets through trusted trade opportunities.', image: photos.trade, to: enquiryLink('General Enquiries', 'International trade') },
  { title: 'Bond Opportunity Discovery', description: 'Explore bond opportunities to fund growth and strategic projects.', image: photos.bonds, to: enquiryLink('Financial Hub', 'Bond opportunity discovery') },
]

const ecosystem = [
  { title: 'Digital Marketplace', icon: ShoppingCart },
  { title: 'Technology Solutions', icon: Laptop },
  { title: 'Financing & Capital Access', icon: Coins },
  { title: 'Data & Intelligence', icon: ChartNoAxesColumnIncreasing },
  { title: 'Strategic Partnerships', icon: Handshake, planned: true },
  { title: 'Healthcare Solutions', icon: Activity, planned: true },
]

export default function Home() {
  return <>
    <Hero title={<>DaKa Fursa.<br /><em>Catch<br className="home-break" /> Opportunities.</em></>} description={site.description}
      image={photos.home} variant="home">
      <Button to="/about" icon="right">Explore DaKa World</Button>
      <Button to="/financial-hub" variant="outline">Discover Financial Hub</Button>
    </Hero>
    <section className="section container" id="opportunities">
      <Reveal><SectionTitle title="A world of opportunities">
        <p>Access practical, high-impact opportunities across trade, procurement and capital that help businesses and institutions grow in Tanzania and beyond.</p>
      </SectionTitle></Reveal>
      <div className="grid-three">{priorities.map((card, index) => <Reveal key={card.title} delay={index * 0.06}><PhotoCard {...card} /></Reveal>)}</div>
    </section>
    <section className="section section--mint ecosystem-section">
      <div className="container">
        <Reveal><SectionTitle title="One ecosystem. Many possibilities.">
          <p>An integrated ecosystem that opens up more ways to grow, trade, invest and create lasting value.</p>
        </SectionTitle></Reveal>
        <div className="ecosystem-grid">
          {ecosystem.map(({ title, icon: Icon, planned }, index) => <Reveal className="ecosystem-item" key={title} delay={index * 0.045}>
            <Icon size={34} strokeWidth={1.55} aria-hidden="true" />
            <h3>{title}</h3>{planned && <span className="future-label">Future focus</span>}
          </Reveal>)}
        </div>
      </div>
    </section>
    <section className="section section--compact container">
      <Reveal><Banner title={<>Connecting ambition<br className="desktop-only" /> with opportunity.</>} image={photos.executive}
        actions={<Button to="/financial-hub" icon="right">Discover Financial Hub</Button>}>
        Explore financing options, bond opportunities and connections to capital through DaKa Financial Hub.
      </Banner></Reveal>
      <Reveal className="partnership-strip">
        <div><h2>Let’s create opportunities together.</h2><p>Explore a partnership with DaKa World.</p></div>
        <Link className="text-link" to={enquiryLink('Business Partnerships')}>Explore Partnerships <ArrowRight size={19} aria-hidden="true" /></Link>
      </Reveal>
    </section>
  </>
}
