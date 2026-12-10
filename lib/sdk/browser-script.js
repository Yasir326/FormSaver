/* global module */
const source = String.raw`(function () {
  "use strict";

  // Browser-only drafts. Form values are never sent to FormSaver servers.
  var tag = document.currentScript;
  var projectKey = tag && tag.getAttribute("data-project-key");
  if (!/^fs_pk_[0-9a-f]{32}$/.test(projectKey || "")) {
    console.warn("[FormSaver] A valid data-project-key is required.");
    return;
  }

  var PREFIX = "formsaver:v1:" + projectKey + ":";
  var MAX_VALUE_LENGTH = 2000;
  var MAX_BYTES = 16000;
  var SENSITIVE_NAME = /(?:passw(?:or)?d|passcode|secret|token|auth|api.?key|card.?number|credit.?card|debit.?card|cvv|cvc|iban|bank|account.?number|sort.?code|ssn|social.?security|national.?insurance|passport|birth|dob|medical|health|diagnos|symptom|pin.?code|otp|one.?time)/i;
  var SENSITIVE_AUTOCOMPLETE = /(?:^|\s)(?:cc-|current-password|new-password|one-time-code|bday|sex|transaction-)/i;
  var VALID_NAME = /^[A-Za-z][A-Za-z0-9_:-]{0,79}$/;
  var active = Object.create(null);

  function readStorage(key) {
    try { return window.localStorage.getItem(key); } catch (_) { return null; }
  }
  function writeStorage(key, value) {
    try { window.localStorage.setItem(key, value); return true; } catch (_) { return false; }
  }
  function removeStorage(key) {
    try { window.localStorage.removeItem(key); return true; } catch (_) { return false; }
  }
  function notify(name, formKey) {
    window.dispatchEvent(new CustomEvent("formsaver:" + name, {
      detail: { projectKey: projectKey, formKey: formKey }
    }));
  }
  function formControls(form, name) {
    return Array.prototype.filter.call(form.elements, function (element) {
      return element && element.form === form && element.name === name;
    });
  }
  function safeControl(control) {
    if (!control || control.disabled || control.readOnly || control.isContentEditable) return false;
    if (!control.name || !VALID_NAME.test(control.name) || SENSITIVE_NAME.test(control.name) || /(?:^|[_:-])cc(?:[_:-]|$)/i.test(control.name)) return false;
    if (SENSITIVE_AUTOCOMPLETE.test(control.autocomplete || "")) return false;
    if (control.hasAttribute && control.hasAttribute("data-formsaver-ignore")) return false;
    if (control.closest && control.closest("[data-formsaver-ignore]")) return false;
    var node = control.tagName && control.tagName.toLowerCase();
    var type = (control.type || "").toLowerCase();
    if (node === "textarea") return true;
    if (node === "select") return !control.multiple;
    if (node !== "input") return false;
    return ["text", "email", "url", "search", "tel", "number", "checkbox", "radio"].indexOf(type) !== -1;
  }
  function encode(controls) {
    if (!controls.length) return undefined;
    var valid = controls.filter(safeControl);
    if (!valid.length || valid.length !== controls.length) return undefined;
    var type = (valid[0].type || "").toLowerCase();
    if (type === "radio") {
      if (!valid.every(function (c) { return c.type === "radio"; })) return undefined;
      var selected = valid.filter(function (c) { return c.checked; })[0];
      return { kind: "radio", value: selected ? String(selected.value).slice(0, MAX_VALUE_LENGTH) : null };
    }
    if (valid.length !== 1) return undefined;
    var c = valid[0];
    if (type === "checkbox") return { kind: "checkbox", value: Boolean(c.checked) };
    var value = String(c.value || "");
    if (value.length > MAX_VALUE_LENGTH) return undefined;
    return { kind: "text", value: value };
  }
  function apply(control, prop, value) {
    var base = control.tagName.toLowerCase() === "textarea" ? window.HTMLTextAreaElement.prototype :
      control.tagName.toLowerCase() === "select" ? window.HTMLSelectElement.prototype : window.HTMLInputElement.prototype;
    var descriptor = Object.getOwnPropertyDescriptor(base, prop);
    if (descriptor && descriptor.set) descriptor.set.call(control, value);
    else control[prop] = value;
    control.dispatchEvent(new Event("input", { bubbles: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function isDefault(control) {
    var type = (control.type || "").toLowerCase();
    if (type === "checkbox" || type === "radio") return control.checked === control.defaultChecked;
    if (control.tagName.toLowerCase() === "select") {
      var option = Array.prototype.find.call(control.options, function (o) { return o.defaultSelected; });
      return control.value === (option ? option.value : (control.options[0] ? control.options[0].value : ""));
    }
    return control.value === (control.defaultValue || "");
  }

  function attach(form, options) {
    if (!form || !form.tagName || form.tagName.toLowerCase() !== "form") {
      throw new Error("[FormSaver] attach() requires a form element.");
    }
    if (!options || typeof options.formKey !== "string" || !VALID_NAME.test(options.formKey)) {
      throw new Error("[FormSaver] A valid formKey is required.");
    }
    if (!Array.isArray(options.allowedFields) || !options.allowedFields.length ||
      !options.allowedFields.every(function (name) {
        return typeof name === "string" && VALID_NAME.test(name) &&
          !SENSITIVE_NAME.test(name) && !/(?:^|[_:-])cc(?:[_:-]|$)/i.test(name);
      })) {
      throw new Error("[FormSaver] Provide an explicit allowlist of non-sensitive field names.");
    }
    var allowed = Array.from(new Set(options.allowedFields));
    var formKey = options.formKey;
    if (active[formKey]) throw new Error("[FormSaver] formKey is already attached on this page.");
    var days = Number(options.retentionDays);
    if (!Number.isFinite(days)) days = 7;
    days = Math.max(1, Math.min(30, Math.floor(days)));
    var delay = Number(options.debounceMs);
    if (!Number.isFinite(delay)) delay = 250;
    delay = Math.max(100, Math.min(2000, Math.floor(delay)));
    var storageKey = PREFIX + formKey;
    var timer = null;
    var disposed = false;
    var stopped = false;
    var applying = false;
    var reporting = options.reportEvents === true;
    var emitted = Object.create(null);

    function reportOnce(eventType) {
      if (!reporting || emitted[eventType]) return;
      emitted[eventType] = true;
      try {
        if (!tag || !tag.src || !window.fetch) return;
        var endpoint = new URL("/api/events", tag.src).href;
        // Send only event names and project/form keys. NEVER send field contents.
        var request = window.fetch(endpoint, {
          method: "POST",
          mode: "cors",
          credentials: "omit",
          keepalive: true,
          headers: { "Content-Type": "text/plain;charset=UTF-8" },
          body: JSON.stringify({
            projectKey: projectKey,
            formKey: formKey,
            eventType: eventType
          })
        });
        if (request && request.catch) request.catch(function () {});
      } catch (_) {
        // Analytics must never block or interrupt form recovery.
      }
    }


    function save() {
      if (disposed || stopped) return false;
      var fields = {};
      allowed.forEach(function (name) {
        var entry = encode(formControls(form, name));
        if (entry !== undefined) fields[name] = entry;
      });
      if (!Object.keys(fields).length) return false;
      var draft = { v: 1, expiresAt: Date.now() + days * 86400000, fields: fields };
      var encoded = JSON.stringify(draft);
      if (encoded.length > MAX_BYTES) return false;
      var saved = writeStorage(storageKey, encoded);
      if (saved) { notify("saved", formKey); reportOnce("draft_saved"); }
      return saved;
    }
    function restore() {
      if (disposed) return false;
      var raw = readStorage(storageKey);
      if (!raw) return false;
      var draft;
      try { draft = JSON.parse(raw); } catch (_) { removeStorage(storageKey); return false; }
      if (!draft || draft.v !== 1 || !Number.isFinite(draft.expiresAt) ||
        draft.expiresAt <= Date.now() || !draft.fields ||
        typeof draft.fields !== "object" || Array.isArray(draft.fields)) {
        removeStorage(storageKey);
        return false;
      }
      var restored = false;
      applying = true;
      try {
        allowed.forEach(function (name) {
          if (!Object.prototype.hasOwnProperty.call(draft.fields, name)) return;
          var entry = draft.fields[name];
          var controls = formControls(form, name);
          if (!entry || typeof entry !== "object" || !controls.length ||
            !controls.every(safeControl) || !controls.every(isDefault)) return;
          var type = (controls[0].type || "").toLowerCase();
          if (entry.kind === "radio" && type === "radio" &&
            (entry.value === null || (typeof entry.value === "string" && entry.value.length <= MAX_VALUE_LENGTH))) {
            controls.forEach(function (control) {
              apply(control, "checked", entry.value !== null && control.value === entry.value);
            });
            restored = true;
          } else if (entry.kind === "checkbox" && type === "checkbox" &&
            controls.length === 1 && typeof entry.value === "boolean") {
            apply(controls[0], "checked", entry.value);
            restored = true;
          } else if (entry.kind === "text" && type !== "radio" && type !== "checkbox" &&
            controls.length === 1 && typeof entry.value === "string" &&
            entry.value.length <= MAX_VALUE_LENGTH) {
            if (controls[0].tagName.toLowerCase() === "select" &&
              !Array.prototype.some.call(controls[0].options, function (o) { return o.value === entry.value; })) return;
            apply(controls[0], "value", entry.value);
            restored = true;
          }
        });
      } finally { applying = false; }
      if (restored) { notify("restored", formKey); reportOnce("draft_restored"); }
      return restored;
    }
    function clear() {
      if (timer !== null) clearTimeout(timer);
      timer = null;
      stopped = true; // Never re-save stale values after a confirmed submission.
      var removed = removeStorage(storageKey);
      if (removed) notify("cleared", formKey);
      reportOnce("submission_succeeded");
      return removed;
    }
    function changed(event) {
      if (disposed || applying) return;
      var target = event.target;
      if (!target || allowed.indexOf(target.name) === -1 || !safeControl(target)) return;
      stopped = false;
      reportOnce("form_started");
      if (timer !== null) clearTimeout(timer);
      timer = setTimeout(function () { timer = null; save(); }, delay);
    }
    function pagehide() {
      if (timer !== null) { clearTimeout(timer); timer = null; save(); }
    }
    function destroy() {
      if (disposed) return;
      pagehide();
      disposed = true;
      form.removeEventListener("input", changed);
      form.removeEventListener("change", changed);
      window.removeEventListener("pagehide", pagehide);
      delete active[formKey];
    }
    form.addEventListener("input", changed);
    form.addEventListener("change", changed);
    window.addEventListener("pagehide", pagehide);
    var controller = Object.freeze({
      save: save, restore: restore, clear: clear, destroy: destroy,
      reportFailure: function () { if (!disposed) reportOnce("submission_failed"); }
    });
    active[formKey] = controller;
    if (options.restoreOnAttach !== false) restore();
    return controller;
  }

  window.FormSaver = Object.freeze({
    version: "0.3.0",
    projectKey: projectKey,
    ready: true,
    attach: attach
  });
  notify("ready", "");
})();`;

// The same source is served by the Next.js route and exercised in SDK tests.
module.exports = { source };
