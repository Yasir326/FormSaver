# FormSaver browser SDK — autosave MVP

The existing `/sdk/v1.js` URL now serves a browser-only autosave SDK. It **does not send form contents to FormSaver or Supabase**. The script is intended for ordinary HTML form elements. Mobile, analytics, and cloud syncing are not supported yet.

## 1. Install on a website

Create a **Web** project in FormSaver and copy the real script URL and public key from **Projects → View project**. Add `data-formsaver` to a form whose fields have `name` attributes.

```html
<form data-formsaver>
  <label>Name <input name="name"></label>
  <label>Message <textarea name="message"></textarea></label>
  <button type="submit">Send</button>
</form>

<script defer src="https://formsaver.net/sdk/v1.js"
  data-project-key="YOUR_REAL_PUBLIC_PROJECT_KEY"></script>
<script>
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.querySelector("form[data-formsaver]");
    var draft = window.FormSaver.attach(form, {
      formKey: "contact",
      allowedFields: ["name", "message"],
      retentionDays: 7
    });

    // On your form's ACTUAL confirmed-success response:
    // draft.clear();
    // Do NOT clear on a submit click before the server confirms success.
  });
</script>
```

To use an unpublished local deployment, replace the script host with `http://localhost:3000`. Public and local installations need a valid `fs_pk_` project key.

## 2. Test on a different local website

1. Run FormSaver: `npm run dev` (port **3000**).
2. Open `examples/autosave-demo.html`, replace `REPLACE_WITH_YOUR_PUBLIC_PROJECT_KEY` with the key from your project.
3. In another terminal run `python3 -m http.server 4173 --directory examples`.
4. Open `http://localhost:4173/autosave-demo.html`. Enter a name and message.
5. Refresh: both values should be restored. A password is never saved.
6. Click **Simulate successful submission**. Refresh again: the cleared draft should not return.

This example uses a second origin (port 4173) to test script loading. Its success action is simulated **only** for the demo and makes no server request.

Run dependency-free SDK unit tests with `npm run test:sdk`. Run `npm run lint`, `npx tsc --noEmit` and `npm run build` before merging.

## 3. API

```js
var draft = window.FormSaver.attach(formElement, {
  formKey: "contact",             // unique per form within this project on the website
  allowedFields: ["name", "message"], // REQUIRED; no field is collected automatically
  retentionDays: 7,              // 1–30 days, default 7
  debounceMs: 250,               // 100–2000 ms, default 250
  restoreOnAttach: true
});
draft.save();       // flush a draft immediately
draft.restore();    // restore only unchanged/default field values
draft.clear();      // call only after your server confirms success
draft.destroy();    // unbind handlers (for SPA cleanup)
```

Events available on `window`: `formsaver:ready`, `formsaver:saved`, `formsaver:restored`, `formsaver:cleared`. Their `detail` contains **only** `projectKey` and `formKey`, not form data.

Supported inputs: ordinary text-like inputs, textarea, single-select, checkbox and radio. Disabled/readonly controls, passwords, hidden inputs, file inputs, payment-related fields, and sensitive-name/autocomplete fields are excluded. Field names must use letters, numbers, underscores, dashes or colons. Drafts are separated by public project key and form key, within the host website's own localStorage origin. **The same browser user profile shares drafts**.

## 4. Privacy and limitations

- Browser `localStorage` holds **unencrypted plain text**. Only use with explicit approval from the host website, non-sensitive fields, and an appropriate privacy notice. Any JavaScript running on the same origin can access these drafts; do not use on shared-device or high-risk forms.
- An allowlisted free-text field can still contain sensitive information typed by a visitor. The SDK cannot guarantee the content is non-sensitive; choose fields carefully.
- Storage may be unavailable or full. The SDK fails closed (no draft saved) rather than sending data elsewhere.
- It never intercepts the actual network form submission, and never clears until the host explicitly calls `clear()` after confirmed success.
- Drafts are stored at most 30 days, but expired items are removed lazily when the matching form attaches, not by a background job.
- Only one SDK project key should be loaded on a page. Use a unique `formKey` for each form, including when different pages share an origin.
- There is no server-side storage, project-key verification, event collection, analytics, admin recovery or React Native support yet.
- React-controlled forms need integration after component mount; manage `destroy()` on unmount and check the host framework's state synchronization.
