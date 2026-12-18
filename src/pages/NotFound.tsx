import { Button } from '../components/ui'

export default function NotFound() {
  return <section className="section container simple-page">
    <h1>Page not found</h1>
    <p>Check the address or return to the DaKa World homepage.</p>
    <Button to="/" icon="right">Back to Home</Button>
  </section>
}
