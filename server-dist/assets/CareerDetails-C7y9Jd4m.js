import { M as require_dist, N as require_react, P as __toESM, _ as Button, h as updateMetadata, j as require_jsx_runtime, m as careerMetadata, t as getCareer } from "../entry-server.js";
import { t as JobDetails } from "./job-details-DjMyrqPW.js";
// src/pages/CareerDetails.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_dist = require_dist();
var import_jsx_runtime = require_jsx_runtime();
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
