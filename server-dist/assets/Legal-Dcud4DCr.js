import { b as require_dist, y as require_jsx_runtime } from "../entry-server.js";
// src/pages/Legal.tsx
var import_dist = require_dist();
var import_jsx_runtime = require_jsx_runtime();
function Legal() {
	const privacy = (0, import_dist.useLocation)().pathname === "/privacy";
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "section container simple-page legal-page",
		children: privacy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Privacy Policy" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "This notice explains how DaKa World handles information submitted through this website." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Information collected and its purpose" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Accounts contain your name, email address, password hash, account type, and organisation if supplied. Listings contain the details and images you submit. Enquiries contain your message and contact details. We use this information to provide your account, review and publish listings, and respond to enquiries." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Public and private information" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Approved listing details and images appear publicly. Avoid including personal documents or private addresses in a listing. Your account details and enquiry history are accessible to you and authorised administrators. Site hosting and database services support storage and operation." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Cookies and storage" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Essential cookies maintain your sign-in session and protect form submissions. Your language preference is stored on your device. Browser storage also shows confirmation messages after saving." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Managing your information" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "You can edit your profile and listings, and close listings that are no longer available. Use the enquiry form to request access, correction, removal, or a restriction on the use of your information. We review requests and may need to verify your identity. Records may be retained where needed to resolve an enquiry, maintain account security, or meet applicable obligations." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Contact and changes" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
				"Send privacy questions through the ",
				/* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Link, {
					to: "/contact",
					reloadDocument: true,
					children: "contact form"
				}),
				". Changes to this notice will appear on this page."
			] })
		] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Terms and Conditions" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "DaKa World provides a website for discovering opportunities, publishing reviewed listings, and contacting the DaKa team." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Accounts and listings" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Provide accurate information and keep your password private. Submit only content you are entitled to publish. Listings must describe lawful goods or services. New listings and edits are reviewed before publication. Administrators may reject or close unsuitable listings and suspend accounts that misuse the service." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Enquiries and transactions" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Submitting an enquiry does not confirm an order, financing approval, or a contract. Verify a listing and the other party before making arrangements. Any price, payment, delivery, or commercial agreement must be confirmed with the relevant party." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Financial opportunities" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Financing partners assess applications and determine their own terms. Bond discovery enquiries may lead to a referral to a licensed intermediary. External providers have their own terms and privacy notices." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Careers" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Follow the application instructions published with each vacancy. Availability and deadlines may change. Submitting an application does not guarantee employment." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Questions" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
				"Use the ",
				/* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Link, {
					to: "/contact",
					reloadDocument: true,
					children: "contact form"
				}),
				" for questions, corrections, or reports about content."
			] })
		] })
	});
}
export { Legal as default };
