'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Alert, Box, Button, Card, CardContent, Divider, Stack, Tab, Tabs, Typography } from '@mui/material';
import CodeOutlined from '@mui/icons-material/CodeOutlined';
import SmartphoneOutlined from '@mui/icons-material/SmartphoneOutlined';
import { PageHeading } from '../ui';

const steps = [
  {
    title: 'Open a website project',
    text: 'Each project has its own public project key and copyable script. Open Projects, then select View project.',
  },
  {
    title: 'Choose allowed fields',
    text: 'Attach FormSaver to one form and list only the non-sensitive input names it may save. No fields are collected by default.',
  },
  {
    title: 'Test draft recovery',
    text: 'Type into allowed fields and refresh. Drafts stay in that website’s localStorage and expire after seven days by default.',
  },
  {
    title: 'Enable event-only analytics',
    text: 'Set reportEvents: true and ensure the project website hostname matches the site. No answers are sent.',
  },
  {
    title: 'Clear after confirmed success',
    text: 'Call clear() only after confirmed success, or reportFailure() after a confirmed failure. These trigger events when reporting is enabled.',
  },
];

export default function Integrations() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <PageHeading title="Integrations" subtitle="Connect FormSaver to a website or application." />
      <Card>
        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, '&:last-child': { pb: 3 } }}>
          <Tabs value={tab} onChange={(_event, value: number) => setTab(value)} sx={{ mb: 2 }}>
            <Tab label="Web / React" icon={<CodeOutlined fontSize="small" />} iconPosition="start" />
            <Tab label="React Native" icon={<SmartphoneOutlined fontSize="small" />} iconPosition="start" />
          </Tabs>
          <Divider sx={{ mb: 3 }} />
          {tab === 0 ? (
            <>
              <Typography variant="h6" sx={{ mb: 1 }}>Website autosave & recovery</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                The JavaScript SDK now supports browser-only draft saving and restoration. There is no npm package required for plain HTML sites.
              </Typography>
              <Stack spacing={2.5} sx={{ mb: 3 }}>
                {steps.map((step, index) => (
                  <Stack key={step.title} direction="row" spacing={1.5} alignItems="flex-start">
                    <Box sx={{ flexShrink: 0, width: 27, height: 27, borderRadius: '50%', bgcolor: '#E2F2EC', color: '#0F766E', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 12 }}>
                      {index + 1}
                    </Box>
                    <Box>
                      <Typography variant="subtitle2">{step.title}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{step.text}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
              <Button component={Link} href="/app/projects" variant="contained">View projects and installation code</Button>
              <Alert severity="info" variant="outlined" sx={{ mt: 3 }}>
                Drafts stay in plaintext on the visitor’s browser, not Supabase. When enabled, analytics sends only event types and project/form identifiers. Avoid passwords, payment information and sensitive content. Cloud sync is not available.
              </Alert>
            </>
          ) : (
            <>
              <Typography variant="h6" sx={{ mb: 1 }}>React Native SDK</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Native mobile autosave support is planned. The current browser script is designed for standard HTML forms and must not be used as a React Native storage adapter.
              </Typography>
              <Alert severity="warning" variant="outlined">The React Native SDK has not been published.</Alert>
            </>
          )}
        </CardContent>
      </Card>
    </>
  );
}
