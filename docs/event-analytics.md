# Real form analytics — setup and test

FormSaver's **Overview** and **Analytics** now show real event totals instead of sample statistics. No form answers are uploaded.

## 1. Apply the Supabase migration

In your existing Supabase project, open **SQL Editor** and run:

`supabase/migrations/20261209160000_form_event_analytics.sql`

The migration creates `public.form_events` with RLS, a restricted anonymous event-recording function (`record_form_event`), and an owner-scoped aggregate function (`get_form_event_counts`). The UI shows a setup warning if the function is not installed.

Do **not** add a Supabase service-role secret to the browser. The API uses your existing `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` on the server to call the restricted function. The public project key is not a secret.

## 2. Enable reporting for a website

1. Open **Projects → View project** for a **Web** project.
2. Under **Analytics website hostname**, enter the *exact* domain of the embedded form, such as `example.com` or `localhost` for testing. Save the domain. The endpoint rejects event records from other website hostnames. No domain means no ingestion.
3. Copy the installation snippet from the project page. It uses `window.FormSaver.attach(form, { formKey, allowedFields, reportEvents: true })`.
4. Only configure **non-sensitive** fields in `allowedFields`. Draft values stay in that website's own browser `localStorage`.
5. On successful server response, call `draft.clear()`. For confirmed submission failure, call `draft.reportFailure()`. Neither event is reported automatically on a submit click.

The events sent to `POST /api/events` contain **only**:
```json
{"projectKey":"fs_pk_…","formKey":"contact","eventType":"form_started"}
```

The allowed event types are `form_started`, `draft_saved`, `draft_restored`, `submission_succeeded` and `submission_failed`. Reporting is disabled by default. When enabled, each type is reported **at most once per form attachment**; reattaching after a refresh can create another count.

## 3. Local demo

1. Run `npm run dev` on port 3000.
2. Set the **Web project's domain to `localhost`** in the project detail page.
3. Replace the public key placeholder in `examples/autosave-demo.html`.
4. In a second terminal run `python3 -m http.server 4173 --directory examples`.
5. Open `http://localhost:4173/autosave-demo.html`, enter test text and refresh the page.
6. Click **Simulate successful submission**.
7. Open `http://localhost:3000/app` or `http://localhost:3000/app/analytics`; the form start, restore and success event counts should appear.

The demo success is **simulated**; it does not submit to any real backend. The displayed success event reflects that demo signal.

Run tests and checks:
```bash
npm run test:sdk
npm run lint
npx tsc --noEmit
npm run build
```

## Privacy and limits

- **Drafts:** plaintext localStorage, accessible to JavaScript on the host website. Keep the explicit field allowlist. Do not store passwords, payment details or sensitive free text.
- **Event analytics:** only project key, form key, event type and database timestamp are stored in Supabase. No form answers, visitor ID, cookie or IP address is stored in the `form_events` table.
- **Origin checks:** the endpoint accepts HTTPS websites or HTTP localhost for testing, and requires a matching configured website hostname. These are abuse barriers, **not authentication**: public project keys and Origin headers can be spoofed by a non-browser client. Do not treat event counts as verified or fraud-proof.
- **Rate limiting:** at most 120 events per minute per project; submissions may be dropped if the limit is reached.
- **Counts:** numbers reflect event calls, not unique visitors or conversion rates. No individual tracking is included.
- **Retention:** the MVP does not yet implement automatic deletion of old event records. The dashboard queries the current seven UTC calendar days. Plan an explicit retention job before broad production rollout.
- No mobile SDK, cloud draft recovery, payment integration or visitor attribution is included.
