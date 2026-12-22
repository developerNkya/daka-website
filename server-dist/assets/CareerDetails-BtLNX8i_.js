import { S as __toESM, b as require_dist, i as updateMetadata, m as httpsUrl, o as Button, r as careerMetadata, t as getCareer, x as require_react, y as require_jsx_runtime } from "../entry-server.js";
import { a as BriefcaseBusiness, i as CalendarDays, r as formatDeadline } from "./careers-CHdMYkgU.js";
import { u as MapPin } from "./schemas-BuYm-7nb.js";
// src/components/job-details.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dist = require_dist();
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
// src/pages/CareerDetails.tsx
function CareerDetails({ initialCareer, initialPath }) {
	const { slug = "" } = (0, import_dist.useParams)();
	const [result, setResult] = import_react.useState(initialPath === `/careers/${slug}` && initialCareer !== void 0 ? {
		slug,
		data: initialCareer
	} : void 0);
	const [attempt, setAttempt] = import_react.useState(0);
	const job = result?.slug === slug ? result.data : void 0;
	import_react.useEffect(() => {
		if (job !== void 0) return;
		const controller = new AbortController();
		getCareer(slug, controller.signal).then((data) => {
			if (!controller.signal.aborted) setResult({
				slug,
				data
			});
		}, () => {
			if (!controller.signal.aborted) setResult({
				slug,
				data: "unavailable"
			});
		});
		return () => controller.abort();
	}, [
		slug,
		attempt,
		job
	]);
	import_react.useEffect(() => {
		updateMetadata(careerMetadata(slug, job));
	}, [slug, job]);
	if (job && job !== "unavailable") return /* @__PURE__ */ import_jsx_runtime.jsx(JobDetails, { job });
	if (job === void 0) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "container section",
		role: "status",
		children: "Loading opportunity…"
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "container section simple-page",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: job === "unavailable" ? "Opportunity temporarily unavailable" : "Opportunity unavailable" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: job === "unavailable" ? "We couldn’t load this opportunity. Please try again." : "This opportunity may have closed or moved." }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "actions",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					to: "/careers#current-opportunities",
					children: "View current opportunities"
				}), job === "unavailable" && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					className: "button button--quiet",
					type: "button",
					onClick: () => {
						setResult(void 0);
						setAttempt((value) => value + 1);
					},
					children: "Try again"
				})]
			})
		]
	});
}
export { CareerDetails as default };
