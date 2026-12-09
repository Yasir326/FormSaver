"use client";

import Link from "next/link";
import {
  Alert, Box, Button, Card, CardContent, Stack, Table, TableBody,
  TableCell, TableContainer, TableHead, TableRow, Typography,
} from "@mui/material";
import AddRounded from "@mui/icons-material/AddRounded";
import { MetricCard, PageHeading, SectionCard } from "@/components/formsaver/ui";
import type { AnalyticsSnapshot, DailyCounts } from "@/lib/analytics";

const format = (value: number) => value.toLocaleString("en-GB");
function dayLabel(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    weekday: "short", timeZone: "UTC",
  });
}

function ActivityChart({ daily }: { daily: DailyCounts[] }) {
  const max = Math.max(1, ...daily.map((day) => Math.max(day.started, day.succeeded)));
  return (
    <>
      <Stack direction="row" spacing={3} sx={{ mb: 2 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 10, height: 10, bgcolor: "#0F766E", borderRadius: 0.5 }} />
          <Typography variant="caption">Started</Typography>
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center">
          <Box sx={{ width: 10, height: 10, bgcolor: "#9FD3C7", borderRadius: 0.5 }} />
          <Typography variant="caption">Confirmed success</Typography>
        </Stack>
      </Stack>
      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))", gap: 1.5, minHeight: 202 }}>
        {daily.map((day) => (
          <Stack key={day.date} alignItems="center" justifyContent="end" spacing={1} sx={{ minWidth: 0 }}>
            <Stack
              direction="row" alignItems="flex-end" justifyContent="center" spacing={0.5}
              sx={{ width: "100%", height: 165, borderBottom: "1px solid #DCE6E2" }}
            >
              <Box title={format(day.started) + " starts on " + day.date}
                sx={{ width: "35%", height: (day.started / max * 100) + "%", bgcolor: "#0F766E", borderRadius: "3px 3px 0 0" }} />
              <Box title={format(day.succeeded) + " confirmed successes on " + day.date}
                sx={{ width: "35%", height: (day.succeeded / max * 100) + "%", bgcolor: "#9FD3C7", borderRadius: "3px 3px 0 0" }} />
            </Stack>
            <Typography variant="caption" color="text.secondary">{dayLabel(day.date)}</Typography>
          </Stack>
        ))}
      </Box>
    </>
  );
}

export default function RealAnalytics({
  snapshot, mode,
}: {
  snapshot: AnalyticsSnapshot;
  mode: "overview" | "analytics";
}) {
  const hasEvents = Object.values(snapshot.totals).some((value) => value > 0);
  return (
    <>
      <PageHeading
        title={mode === "overview" ? "Overview" : "Analytics"}
        subtitle={mode === "overview"
          ? "Real form activity reported by connected websites."
          : "See event counts across your websites and forms."}
        action={mode === "overview" ? (
          <Button component={Link} href="/app/projects" variant="contained" startIcon={<AddRounded />}>
            Add project
          </Button>
        ) : undefined}
      />
      <Stack direction={{ xs: "column", md: "row" }} spacing={1} sx={{ mb: 3, justifyContent: "space-between" }}>
        <Typography variant="body2" color="text.secondary">
          Last 7 UTC calendar days · Real events only
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {format(snapshot.activeProjects)} active projects · {format(snapshot.activeForms)} reporting forms
        </Typography>
      </Stack>
      {snapshot.errorMessage && <Alert severity="warning" sx={{ mb: 3 }}>{snapshot.errorMessage}</Alert>}
      {!hasEvents && !snapshot.errorMessage && (
        <Alert severity="info" sx={{ mb: 3 }}>
          No events received yet. Enable event reporting on your website project and use the test form.
          The analytics dashboard no longer displays sample data.
        </Alert>
      )}
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(2,minmax(0,1fr))", lg: "repeat(4,minmax(0,1fr))" }, gap: 2, mb: 3 }}>
        <MetricCard label="Form start events" number={format(snapshot.totals.started)} description="First approved field interaction per form attachment" />
        <MetricCard label="Confirmed submissions" number={format(snapshot.totals.succeeded)} description="Reported after the host confirms success" />
        <MetricCard label="Draft restores" number={format(snapshot.totals.restored)} description="Drafts successfully restored in the browser" />
        <MetricCard label="Reported failures" number={format(snapshot.totals.failed)} description="Failures explicitly reported by the host" />
      </Box>
      <Box sx={{ mb: 3 }}>
        <SectionCard title="Daily form activity" subtitle="Event counts, not unique visitors or conversion rates">
          <ActivityChart daily={snapshot.daily} />
        </SectionCard>
      </Box>
      <Card>
        <CardContent sx={{ p: 0, "&:last-child": { pb: 0 } }}>
          <Box sx={{ px: 3, pt: 3, pb: 2 }}>
            <Typography variant="h6">Reporting forms</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
              Counts grouped by website project and form key
            </Typography>
          </Box>
          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 660 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ pl: 3 }}>Form / project</TableCell>
                  <TableCell align="right">Starts</TableCell>
                  <TableCell align="right">Draft saves</TableCell>
                  <TableCell align="right">Restored</TableCell>
                  <TableCell align="right">Succeeded</TableCell>
                  <TableCell align="right" sx={{ pr: 3 }}>Failed</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {snapshot.forms.map((form) => (
                  <TableRow key={form.projectId + ":" + form.formKey}>
                    <TableCell sx={{ pl: 3 }}>
                      <Typography variant="body2" fontWeight={700}>{form.formKey}</Typography>
                      <Typography variant="caption" color="text.secondary">{form.projectName}</Typography>
                    </TableCell>
                    <TableCell align="right">{format(form.started)}</TableCell>
                    <TableCell align="right">{format(form.saved)}</TableCell>
                    <TableCell align="right">{format(form.restored)}</TableCell>
                    <TableCell align="right">{format(form.succeeded)}</TableCell>
                    <TableCell align="right" sx={{ pr: 3 }}>{format(form.failed)}</TableCell>
                  </TableRow>
                ))}
                {!snapshot.forms.length && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      <Box sx={{ py: 4 }}>
                        <Typography variant="body2" color="text.secondary">
                          Activity from connected forms will appear here.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
      <Typography color="text.secondary" variant="caption" sx={{ display: "block", mt: 2.5 }}>
        Counts reflect reported events, not verified unique users. Events can be repeated or blocked by browser privacy settings.
        Form contents are not included.
      </Typography>
    </>
  );
}
