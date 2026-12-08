# FormSaver icon implementation

**Goal:** Integrate the supplied custom FormSaver assets into the existing Next.js 16 + MUI app. Keep existing page layouts, routes, colours and functionality.

## Asset mapping

All image files are included in this bundle, with paths relative to the project root.

| Asset | Where to use |
| --- | --- |
| `public/brand/formsaver-mark.png` | FormSaver logo in `components/formsaver/AppShell.tsx` sidebar header and `app/page.tsx` landing-page header; use it to create `app/icon.png` for the browser favicon if desired |
| `public/icons/formsaver/overview.png` | Sidebar **Overview** → `/app` |
| `public/icons/formsaver/projects.png` | Sidebar **Projects** → `/app/projects` |
| `public/icons/formsaver/forms.png` | Sidebar **Forms** → `/app/forms` |
| `public/icons/formsaver/analytics.png` | Sidebar **Analytics** → `/app/analytics` |
| `public/icons/formsaver/alerts.png` | Sidebar **Alerts** → `/app/alerts` |
| `public/icons/formsaver/integrations.png` | Sidebar **Integrations** → `/app/integrations` |
| `public/icons/formsaver/billing.png` | Sidebar **Billing** → `/app/billing` |
| `public/icons/formsaver/settings.png` | Sidebar **Settings** → `/app/settings` |

## Implementation notes

1. In `components/formsaver/AppShell.tsx`, replace only the eight matching MUI sidebar icons (the `menu` and `more` arrays) with these images. Keep labels, hrefs, active-state behaviour and responsive Drawer unchanged. Replace the header's `LayersOutlined` placeholder with the FormSaver mark.
2. In `app/page.tsx`, replace the header's `LayersOutlined` placeholder with the same mark. Keep the FormSaver wordmark text.
3. Render images using `next/image` with explicit `width`/`height`, descriptive `alt` for the brand mark and `alt=""` for sidebar icons whose labels already convey meaning. Suggested sizes: sidebar **24–28px**, brand **36px**. Preserve image aspect ratio and avoid stretching or adding another heavy background.
4. Optional: use the same matching illustrations as larger section artwork or empty states **only where appropriate**, not in every button, table cell or KPI. Keep standard MUI action icons (menu, arrows, help, add, etc.) unchanged.
5. The supplied assets are **transparent PNGs**, not vector SVGs. Do not rename PNGs to `.svg` or embed them in fake SVG wrappers. If true SVGs are needed, recreate them as vector artwork separately.
6. Verify the sidebar remains readable at desktop/mobile widths, logos are not clipped against the dark sidebar, all nine files load, no broken imports, and `npm run lint` + `npm run build` pass. Do not touch Supabase logic or environment variables.

**Done when:** Every matching navigation item and both headers use the supplied assets, the layout works on mobile, and existing navigation is unaffected.
