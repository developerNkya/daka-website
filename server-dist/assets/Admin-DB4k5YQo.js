import { S as __toESM, x as require_react, y as require_jsx_runtime } from "../entry-server.js";
// src/pages/admin/Admin.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
function Admin() {
	import_react.useEffect(() => {
		window.location.replace("/workspace");
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
		className: "container section",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Opening your workspace…" }), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
			href: "/workspace",
			children: "Continue to sign in"
		})]
	});
}
export { Admin as default };
