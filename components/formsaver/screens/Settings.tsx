'use client';

import { useState, type ReactNode } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Divider,
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { DemoNotice, PageHeading } from '../ui';

function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <Typography
      component="label"
      htmlFor={htmlFor}
      sx={{ display: 'block', mb: 1, fontSize: 13, fontWeight: 650, color: 'text.primary' }}
    >
      {children}
    </Typography>
  );
}

export default function Settings() {
  const [name, setName] = useState('Demo organisation');
  const [retention, setRetention] = useState('7');
  const [alerts, setAlerts] = useState(true);
  const [cloud, setCloud] = useState(false);

  return (
    <>
      <PageHeading title="Settings" subtitle="Configure your workspace and privacy defaults." />
      <Box sx={{ mb: 2.5 }}>
        <DemoNotice />
      </Box>
      <Box sx={{ maxWidth: 760 }}>
        <Card>
          <CardContent sx={{ p: { xs: 2.5, sm: 3.5 }, '&:last-child': { pb: { xs: 2.5, sm: 3.5 } } }}>
            <Stack spacing={0} divider={<Divider sx={{ my: 3.5 }} />}>
              <Box>
                <Typography variant="h6">Workspace</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, mb: 2.5 }}>
                  Details used to identify your organisation.
                </Typography>
                <FieldLabel htmlFor="workspace-name">Workspace name</FieldLabel>
                <TextField
                  id="workspace-name"
                  hiddenLabel
                  fullWidth
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </Box>

              <Box>
                <Typography variant="h6">Data and privacy</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, mb: 2.5 }}>
                  The MVP should save only explicitly allowed fields, with privacy controls enforced in your API and SDK.
                </Typography>
                <Stack spacing={2.5}>
                  <Box sx={{ maxWidth: 280 }}>
                    <FieldLabel htmlFor="draft-retention">Draft retention</FieldLabel>
                    <FormControl fullWidth>
                      <Select
                        id="draft-retention"
                        value={retention}
                        onChange={(e) => setRetention(e.target.value)}
                      >
                        <MenuItem value="1">1 day</MenuItem>
                        <MenuItem value="7">7 days</MenuItem>
                        <MenuItem value="30">30 days</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                  <FormControlLabel
                    control={<Switch checked={cloud} onChange={(e) => setCloud(e.target.checked)} />}
                    label="Enable optional cloud sync (requires appropriate consent and field policy)"
                    sx={{
                      alignItems: 'flex-start',
                      mx: 0,
                      gap: 1.25,
                      '& .MuiFormControlLabel-label': { pt: 0.85, lineHeight: 1.45 },
                    }}
                  />
                </Stack>
              </Box>

              <Box>
                <Typography variant="h6" sx={{ mb: 2 }}>
                  Notifications
                </Typography>
                <FormControlLabel
                  control={<Switch checked={alerts} onChange={(e) => setAlerts(e.target.checked)} />}
                  label="Send workspace form health alerts"
                  sx={{ mx: 0 }}
                />
              </Box>

              <Stack spacing={2.5}>
                <Alert severity="info" variant="outlined">
                  These are display-only controls. Saving production settings requires authenticated Supabase writes with RLS and permission checks.
                </Alert>
                <Box>
                  <Button variant="contained" disabled>
                    Connect database to save
                  </Button>
                </Box>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}
