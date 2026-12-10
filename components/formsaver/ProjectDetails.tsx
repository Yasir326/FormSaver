"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateProjectDomain } from "@/app/app/projects/[id]/actions";
import Link from "next/link";
import {
  Alert, Box, Button, Card, CardContent, Chip, Divider, Snackbar, Stack, TextField, Typography,
} from "@mui/material";
import ArrowBackRounded from "@mui/icons-material/ArrowBackRounded";
import ContentCopyRounded from "@mui/icons-material/ContentCopyRounded";
import { PageHeading, StatusPill } from "@/components/formsaver/ui";

type Project = {
  id: string;
  name: string;
  domain: string | null;
  platform: "Web" | "Mobile";
  status: string;
  created_at: string;
  public_key: string;
};

export default function ProjectDetails({ project, baseUrl }: { project: Project; baseUrl: string }) {
  const [notice, setNotice] = useState("");
  const router = useRouter();
  const [domain, setDomain] = useState(project.domain || "");
  const [domainError, setDomainError] = useState("");
  const [pending, startTransition] = useTransition();

  function saveDomain() {
    setDomainError("");
    startTransition(async () => {
      const result = await updateProjectDomain({ id: project.id, domain });
      if (!result.ok) { setDomainError(result.error); return; }
      setDomain(result.domain);
      setNotice("Website domain updated.");
      router.refresh();
    });
  }
  const snippet = `<!-- Put this on a website page containing a form with data-formsaver -->
<script
  defer
  src="${baseUrl}/sdk/v1.js"
  data-project-key="${project.public_key}"
></script>
<script>
document.addEventListener("DOMContentLoaded", function () {
  var form = document.querySelector("form[data-formsaver]");
  if (!form || !window.FormSaver) return;

  var draft = window.FormSaver.attach(form, {
    formKey: "contact",
    allowedFields: ["name", "message"],
    retentionDays: 7,
    reportEvents: true // Opt in to event-only analytics
  });
  // After your server CONFIRMS successful submission, call draft.clear().
});
</script>`;

  async function copy(value: string, successMessage: string) {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(successMessage);
    } catch {
      setNotice("Clipboard unavailable. Select and copy the text instead.");
    }
  }

  return (
    <>
      <Button component={Link} href="/app/projects" startIcon={<ArrowBackRounded />} color="inherit" sx={{ mb: 2 }}>
        Back to projects
      </Button>
      <PageHeading
        title={project.name}
        subtitle="Project details and integration setup"
        action={<StatusPill status={project.status} />}
      />
      <Stack spacing={3}>
        <Card>
          <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
            <Typography variant="h6" sx={{ mb: 2 }}>Project details</Typography>
            <Stack spacing={1.5}>
              <Detail label="Platform" value={project.platform === "Web" ? "Website" : "Mobile app"} />
              <Detail label="Domain or app identifier" value={project.domain || "Not configured"} />
              {project.platform === "Web" && (
                <Stack spacing={1.1} sx={{ pt: 1 }}>
                  <Typography variant="body2" fontWeight={700}>Analytics website hostname</Typography>
                  <Typography variant="caption" color="text.secondary">Use the hostname of the site containing your form (such as example.com). For the local demo on port 4173, enter localhost.</Typography>
                  {domainError && <Alert severity="error">{domainError}</Alert>}
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                    <TextField size="small" value={domain} onChange={(event) => setDomain(event.target.value)} placeholder="example.com" fullWidth disabled={pending} />
                    <Button variant="outlined" onClick={saveDomain} disabled={pending || !domain.trim() || domain.trim() === project.domain}>{pending ? "Saving…" : "Save domain"}</Button>
                  </Stack>
                </Stack>
              )}
              <Detail label="Project ID" value={project.id} />
              <Detail label="Created" value={new Date(project.created_at).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" })} />
            </Stack>
          </CardContent>
        </Card>
        <Card>
          <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", mb: 1.5 }}>
              <Typography variant="h6">Public project key</Typography>
              <Chip label="Public identifier · not a secret" size="small" color="success" variant="outlined" />
            </Stack>
            <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
              This key identifies the project in a website integration. It does not grant access to private project data.
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} gap={1.5} sx={{ alignItems: { sm: "center" } }}>
              <Box component="code" sx={{ display: "block", flex: 1, p: 2, bgcolor: "#F4F7F5", borderRadius: 1.5, border: "1px solid #DCE6E2", fontSize: 13, overflowWrap: "anywhere" }}>
                {project.public_key}
              </Box>
              <Button variant="outlined" startIcon={<ContentCopyRounded />} onClick={() => void copy(project.public_key, "Project key copied")}>Copy key</Button>
            </Stack>
          </CardContent>
        </Card>
        <Card>
          <CardContent sx={{ p: 3, "&:last-child": { pb: 3 } }}>
            <Typography variant="h6" sx={{ mb: 1 }}>Install FormSaver</Typography>
            {project.platform === "Web" ? (
              <>
                <Typography color="text.secondary" variant="body2" sx={{ mb: 2 }}>
                  Add this to a page containing a form with data-formsaver. The approved inputs must have name="name" and name="message", or change the allowedFields list to match your own non-sensitive field names. Localhost only works on your computer.
                </Typography>
                <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                  <Typography variant="body2" fontWeight={700}>Installation snippet</Typography>
                  <Button size="small" startIcon={<ContentCopyRounded />} onClick={() => void copy(snippet, "Snippet copied")}>Copy snippet</Button>
                </Stack>
                <Box component="pre" sx={{ m: 0, p: 2.5, bgcolor: "#17272B", color: "#DDF3EA", borderRadius: 1.5, overflowX: "auto", whiteSpace: "pre", fontSize: 12, lineHeight: 1.8 }}>
                  {snippet}
                </Box>
                <Divider sx={{ my: 3 }} />
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Test the script</Typography>
                <Typography color="text.secondary" variant="body2" sx={{ mb: 1 }}>
                  Open your website’s browser console and evaluate:
                </Typography>
                <Box component="code" sx={{ display: "block", p: 1.5, bgcolor: "#F4F7F5", borderRadius: 1.2, fontSize: 13 }}>
                  window.FormSaver?.ready
                </Box>
                <Typography color="text.secondary" variant="body2" sx={{ mt: 1.5 }}>
                  true confirms the script loaded. Type in approved fields, refresh and check that the draft returns. With reportEvents enabled and a matching website domain, event counts will appear on the dashboard. Form data itself stays in this browser.
                </Typography>
              </>
            ) : (
              <Alert severity="info">
                The browser bootstrap is for websites. The React Native SDK is planned, but is not implemented yet.
              </Alert>
            )}
            <Alert severity="warning" sx={{ mt: 3 }}>
              Only explicitly allowed fields are saved. Browser drafts are unencrypted, so avoid sensitive data and shared devices. Analytics sends event names and project/form keys only, not answers. Call draft.clear() only after confirmed success; use draft.reportFailure() after a confirmed failure. No cloud sync is implemented.
            </Alert>
          </CardContent>
        </Card>
      </Stack>
      <Snackbar open={Boolean(notice)} autoHideDuration={4000} onClose={() => setNotice("")} message={notice} />
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ alignItems: { sm: "baseline" } }}>
      <Typography variant="body2" color="text.secondary" sx={{ minWidth: 190 }}>{label}</Typography>
      <Typography variant="body2" sx={{ fontWeight: 650, overflowWrap: "anywhere" }}>{value}</Typography>
    </Stack>
  );
}
