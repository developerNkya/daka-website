import { o as Button, y as require_jsx_runtime } from "../entry-server.js";
// src/pages/NotFound.tsx
var import_jsx_runtime = require_jsx_runtime();
function NotFound() {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "section container simple-page",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", { children: "Page not found" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Check the address or return to the DaKa World homepage." }),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				to: "/",
				icon: "right",
				children: "Back to Home"
			})
		]
	});
}
export { NotFound as default };
