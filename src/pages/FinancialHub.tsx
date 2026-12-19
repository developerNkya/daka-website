import { Boxes, FilePenLine, Landmark, Laptop, ShoppingCart, UsersRound } from 'lucide-react'
import { Banner, Button, Hero, PhotoCard, RegisterButton, Reveal, SectionTitle, enquiryLink } from '../components/ui'
import { photos } from '../config/media'

const audiences = [
  { title: 'Buyers', icon: ShoppingCart, description: 'Explore financing options to help you procure goods and services.' },
  { title: 'Suppliers', icon: Boxes, description: 'Access financing to fulfil orders, improve cash flow and grow your business.' },
  { title: 'Financiers', icon: Landmark, description: 'Receive enquiries from buyers and suppliers seeking financing.' },
]
const steps = [
  { title: 'Register on the portal', icon: Laptop },
  { title: 'Submit your enquiry', icon: FilePenLine },
  { title: 'Connect with financing partners', icon: UsersRound },
]
const pathways = [
  { title: 'Purchase Order Financing', image: photos.warehouse },
  { title: 'Supplier Funding', image: photos.supplier },
  { title: 'Project Financing Enquiries', image: photos.project },
]

export default function FinancialHub() {
  return <>
    <Hero variant="finance" image={photos.finance}
      title={<>Connecting ambition with <em>financial opportunity.</em></>}
      description="Connect your business or project with financing partners through DaKa Financial Hub.">
      <RegisterButton />
      <Button to="/financial-hub#how-it-works" variant="outline" icon="down">How It Works</Button>
    </Hero>
    <section className="section container">
      <SectionTitle title="Access financing to grow and deliver."><p>A dedicated hub that connects buyers, suppliers and financiers to explore financing opportunities that support trade, supply and project delivery.</p></SectionTitle>
      <div className="grid-three">
        {audiences.map(({ icon: Icon, title, description }, index) => <Reveal key={title} className="icon-card audience-card" delay={index * 0.18}>
          <Icon size={46} strokeWidth={1.5} aria-hidden="true" /><div><h3>{title}</h3><p>{description}</p></div>
        </Reveal>)}
      </div>
    </section>
    <section id="how-it-works" className="section section--mint">
      <div className="container">
        <SectionTitle title="How it works." />
        <ol className="steps-grid">{steps.map(({ title, icon: Icon }, index) => <li key={title}>
          <Reveal className="step" delay={index * 0.18}><span>{index + 1}</span><Icon strokeWidth={1.5} aria-hidden="true" /><h3>{title}</h3></Reveal>
        </li>)}</ol>
      </div>
    </section>
    <section className="section container">
      <SectionTitle title="Explore financing pathways." />
      <div className="grid-three">
        {pathways.map((pathway, index) => <Reveal key={pathway.title} delay={index * 0.18}><PhotoCard {...pathway} to={enquiryLink('Financial Hub', pathway.title)} /></Reveal>)}
      </div>
      <p className="finance-note">Financing decisions are made independently by the respective financing partners.</p>
    </section>
    <section className="section section--compact container"><Banner title="Ready to get started?" actions={<RegisterButton />} /></section>
  </>
}
