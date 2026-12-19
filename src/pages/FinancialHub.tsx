import { Boxes, FilePenLine, Landmark, Laptop, ShoppingCart, UsersRound } from 'lucide-react'
import { Banner, Button, Hero, PhotoCard, RegisterButton, Reveal, SectionTitle } from '../components/ui'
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
  { title: 'Purchase Order Financing', description: 'Funding linked to a confirmed purchase order may help a business source goods before its buyer pays.', image: photos.warehouse },
  { title: 'Supplier Funding', description: 'A supplier may seek working capital to fulfil an order while managing the gap between delivery and payment.', image: photos.supplier },
  { title: 'Project Financing Enquiries', description: 'Businesses can present a project funding need for consideration by relevant financing partners.', image: photos.project },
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
      <SectionTitle title="Types of financing enquiries."><p>These examples show the kinds of needs you can discuss through DaKa Financial Hub.</p></SectionTitle>
      <div className="grid-three">
        {pathways.map((pathway, index) => <Reveal key={pathway.title} delay={index * 0.18}><PhotoCard {...pathway} /></Reveal>)}
      </div>
      <p className="finance-note">Financing decisions are made independently by the respective financing partners.</p>
    </section>
    <section className="section section--compact container">
      <Banner title={<>Ready to move <em>forward?</em></>} image={photos.financeBanner} actions={<RegisterButton />}>
        Connect your business or project with financing partners through DaKa Financial Hub.
      </Banner>
    </section>
  </>
}
