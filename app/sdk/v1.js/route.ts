// Public SDK bootstrap: no form fields are read, stored, or transmitted here.
// Browser form recovery and analytics will be implemented separately.
const script = String.raw`(function () {
  "use strict";
  var tag = document.currentScript;
  var projectKey = tag && tag.getAttribute("data-project-key");

  if (!/^fs_pk_[0-9a-f]{32}$/.test(projectKey || "")) {
    console.warn("[FormSaver] A valid data-project-key is required.");
    return;
  }

  window.FormSaver = Object.freeze({
    version: "0.1.0-bootstrap",
    projectKey: projectKey,
    ready: true
  });

  window.dispatchEvent(new CustomEvent("formsaver:ready", {
    detail: { projectKey: projectKey }
  }));
})();`;

export function GET() {
  return new Response(script, {
    status: 200,
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Resource-Policy": "cross-origin",
      "Access-Control-Allow-Origin": "*",
    },
  });
}
