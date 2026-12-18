import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'

export default function Legal() {
  const privacy = useLocation().pathname === '/privacy'
  return <article className="section container simple-page legal-page">
    {privacy ? <>
      <h1>Privacy Policy</h1>
      <p>DaKa World uses the information you provide in our contact form to review, respond to and manage your enquiry.</p>
      <h2>Information you provide</h2>
      <p>The form collects your name, email address, enquiry subject, message, consent and a phone number if you choose to provide one. Authorised administrators can access submissions.</p>
      <h2>Website providers</h2>
      <p>We use Supabase to store enquiries and Cloudflare Turnstile to verify submissions and reduce spam. Rate limiting uses derived identifiers on the server. We do not publish your enquiry.</p>
      <h2>Privacy enquiries</h2>
      <p>Use the <Link to="/contact">contact page</Link> to ask about your information or request that we correct or remove it.</p>
    </> : <>
      <h1>Terms and Conditions</h1>
      <p>DaKa World provides this website to describe our services, share opportunities and receive enquiries.</p>
      <h2>Financial opportunities</h2>
      <p>Financing decisions and any offer terms are determined by the relevant financing partner. External registration and application services have their own terms and privacy policies.</p>
      <h2>Career opportunities</h2>
      <p>Follow the instructions on individual listings to apply. Vacancies and deadlines can change when a listing is updated.</p>
      <h2>Questions</h2>
      <p>Please use our <Link to="/contact">contact page</Link> for questions about the website or its content.</p>
    </>}
  </article>
}
