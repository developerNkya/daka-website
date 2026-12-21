import { M as require_dist, j as require_jsx_runtime } from "../entry-server.js";
// src/pages/Legal.tsx
var import_dist = require_dist();
var import_jsx_runtime = require_jsx_runtime();
function Legal() {
	const privacy = (0, import_dist.useLocation)().pathname === "/privacy";
	return /* @__PURE__ */ import_jsx_runtime.jsx("article", {
		className: "section container simple-page legal-page",
		children: privacy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Privacy Policy" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "DaKa World uses the information you provide in our contact form to review, respond to and manage your enquiry." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Information you provide" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "The form collects your name, email address, enquiry subject, message, consent and a phone number if you choose to provide one. Authorised administrators can access submissions." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Website providers" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "We use Supabase to store enquiries and Cloudflare Turnstile to verify submissions and reduce spam. Rate limiting uses derived identifiers on the server. We do not publish your enquiry." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Privacy enquiries" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
				"Use the ",
				/* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Link, {
					to: "/contact",
					children: "contact page"
				}),
				" to ask about your information or request that we correct or remove it."
			] })
		] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Terms and Conditions" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "DaKa World provides this website to describe our services, share opportunities and receive enquiries." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Financial opportunities" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Financing decisions and any offer terms are determined by the relevant financing partner. External registration and application services have their own terms and privacy policies." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Career opportunities" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Follow the instructions on individual listings to apply. Vacancies and deadlines can change when a listing is updated." }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "Questions" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
				"Please use our ",
				/* @__PURE__ */ import_jsx_runtime.jsx(import_dist.Link, {
					to: "/contact",
					children: "contact page"
				}),
				" for questions about the website or its content."
			] })
		] })
	});
}
export { Legal as default };
