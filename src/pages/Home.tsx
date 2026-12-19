import { ArrowRight, Network, Sprout, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Banner, Button, Hero, Reveal, SectionTitle } from '../components/ui'
import { photos } from '../config/media'
import { site } from '../config/site'

const ecosystem = [
  { title: 'DaKa Technologies Limited', description: 'The independent technology engine behind our platforms.', icon: Network },
  { title: 'DaKa Fursa', description: 'A customer-facing way to catch opportunities.', icon: UsersRound },
  { title: 'Future DaKa Entities', description: 'New ventures as the DaKa ecosystem grows.', icon: Sprout },
]

export default function Home() {
  return <>
    <Hero title={<>DaKa Fursa.<br /><em>Catch<br className="home-break" /> Opportunities.</em></>} description={site.description}
      image={photos.home} variant="home">
      <Button to="/about" icon="right">Explore DaKa World</Button>
      <Button to="/financial-hub" variant="outline">Discover Financial Hub</Button>
    </Hero>
    <section className="section container" id="opportunities">
      <Reveal><SectionTitle title="The DaKa ecosystem">
        <p>One master brand connects DaKa World, DaKa Technologies, DaKa Fursa and future DaKa entities to create more opportunities together.</p>
      </SectionTitle></Reveal>
      <div className="home-ecosystem-grid">
        {ecosystem.map(({ title, description, icon: Icon }, index) => <Reveal key={title} delay={index * 0.18}>
          <Link className="home-ecosystem-card" to="/about#our-ecosystem">
            <span className="home-ecosystem-icon"><Icon size={34} strokeWidth={1.7} aria-hidden="true" /></span>
            <h3>{title}</h3><p>{description}</p><span className="home-ecosystem-action">Learn more</span>
          </Link>
        </Reveal>)}
      </div>
    </section>
    <section className="section section--compact container">
      <Reveal><Banner title={<>Connecting ambition<br className="desktop-only" /> with opportunity.</>} image={photos.trade}
        actions={<Button to="/financial-hub" icon="right">Discover Financial Hub</Button>}>
        Explore financing options, bond opportunities and connections to capital through DaKa Financial Hub.
      </Banner></Reveal>
      <Reveal className="partnership-strip">
        <div><h2>Build your career with DaKa.</h2><p>Explore open roles and find where your skills can make an impact.</p></div>
        <Link className="text-link" to="/careers#current-opportunities">Explore Careers <ArrowRight size={19} aria-hidden="true" /></Link>
      </Reveal>
    </section>
  </>
}
