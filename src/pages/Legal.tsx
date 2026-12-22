import { Link, useLocation } from 'react-router-dom'

export default function Legal() {
  const privacy = useLocation().pathname === '/privacy'
  return <article className="section container simple-page legal-page">
    {privacy ? <>
      <h1>Privacy Policy</h1>
      <p>This notice explains how DaKa World handles information submitted through this website.</p>
      <h2>Information collected and its purpose</h2>
      <p>Accounts contain your name, email address, password hash, account type, and organisation if supplied. Listings contain the details and images you submit. Enquiries contain your message and contact details. We use this information to provide your account, review and publish listings, and respond to enquiries.</p>
      <h2>Public and private information</h2>
      <p>Approved listing details and images appear publicly. Avoid including personal documents or private addresses in a listing. Your account details and enquiry history are accessible to you and authorised administrators. Site hosting and database services support storage and operation.</p>
      <h2>Cookies and storage</h2>
      <p>Essential cookies maintain your sign-in session and protect form submissions. Your language preference is stored on your device. Browser storage also shows confirmation messages after saving.</p>
      <h2>Managing your information</h2>
      <p>You can edit your profile and listings, and close listings that are no longer available. Use the enquiry form to request access, correction, removal, or a restriction on the use of your information. We review requests and may need to verify your identity. Records may be retained where needed to resolve an enquiry, maintain account security, or meet applicable obligations.</p>
      <h2>Contact and changes</h2>
      <p>Send privacy questions through the <Link to="/contact" reloadDocument>contact form</Link>. Changes to this notice will appear on this page.</p>
    </> : <>
      <h1>Terms and Conditions</h1>
      <p>DaKa World provides a website for discovering opportunities, publishing reviewed listings, and contacting the DaKa team.</p>
      <h2>Accounts and listings</h2>
      <p>Provide accurate information and keep your password private. Submit only content you are entitled to publish. Listings must describe lawful goods or services. New listings and edits are reviewed before publication. Administrators may reject or close unsuitable listings and suspend accounts that misuse the service.</p>
      <h2>Enquiries and transactions</h2>
      <p>Submitting an enquiry does not confirm an order, financing approval, or a contract. Verify a listing and the other party before making arrangements. Any price, payment, delivery, or commercial agreement must be confirmed with the relevant party.</p>
      <h2>Financial opportunities</h2>
      <p>Financing partners assess applications and determine their own terms. Bond discovery enquiries may lead to a referral to a licensed intermediary. External providers have their own terms and privacy notices.</p>
      <h2>Careers</h2>
      <p>Follow the application instructions published with each vacancy. Availability and deadlines may change. Submitting an application does not guarantee employment.</p>
      <h2>Questions</h2>
      <p>Use the <Link to="/contact" reloadDocument>contact form</Link> for questions, corrections, or reports about content.</p>
    </>}
  </article>
}
