import { n as BriefcaseBusiness, t as CalendarDays } from "./calendar-days-BMXGJp4S.js";
import { t as MapPin } from "./map-pin-DE_jTnR3.js";
import { E as httpsUrl, _ as Button, j as require_jsx_runtime, o as formatDeadline } from "../entry-server.js";
// src/components/job-details.tsx
var import_jsx_runtime = require_jsx_runtime();
function JobDetails({ job, preview = false }) {
	const application = httpsUrl(job.application_url ?? void 0);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("section", {
		className: "job-hero",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "container",
			children: [
				preview ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "future-label",
					children: "Administrator preview"
				}) : /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					variant: "outline",
					to: "/careers#current-opportunities",
					children: "All opportunities"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: job.department }),
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: job.title }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "job-row__meta",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { "aria-hidden": "true" }), job.location] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(BriefcaseBusiness, { "aria-hidden": "true" }), job.employment_type] }),
						job.application_deadline && /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(CalendarDays, { "aria-hidden": "true" }),
							" Apply by ",
							/* @__PURE__ */ import_jsx_runtime.jsx("time", {
								dateTime: job.application_deadline,
								children: formatDeadline(job.application_deadline)
							})
						] })
					]
				})
			]
		})
	}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "container section job-detail",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("article", { children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "About the role" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: job.description }),
			[
				["Responsibilities", job.responsibilities],
				["Qualifications", job.qualifications],
				["Requirements", job.requirements]
			].map(([title, content]) => content && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "job-detail__section",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: title }), /* @__PURE__ */ import_jsx_runtime.jsx("ul", { children: content.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => /* @__PURE__ */ import_jsx_runtime.jsx("li", { children: line.replace(/^\s*[-•]\s+/, "") }, index)) })]
			}, title))
		] }), /* @__PURE__ */ import_jsx_runtime.jsxs("aside", {
			className: "form-card apply-card",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", { children: "How to apply" }),
				job.application_deadline && /* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
					"Applications close on ",
					/* @__PURE__ */ import_jsx_runtime.jsx("time", {
						dateTime: job.application_deadline,
						children: formatDeadline(job.application_deadline)
					}),
					"."
				] }),
				job.application_instructions && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "preserve-lines",
					children: job.application_instructions
				}),
				application && (preview ? /* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: ["Application link: ", application] }) : /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: application,
					icon: "external",
					children: "Apply Now"
				})),
				!application && !job.application_instructions && /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Application instructions will be available here when confirmed." })
			]
		})]
	})] });
}
export { JobDetails as t };
