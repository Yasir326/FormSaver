'use client';

import { Box, Card, CardContent, Chip, Divider, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

export function PageHeading({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, justifyContent: 'space-between', mb: 3.5 }}>
    <Box sx={{ minWidth: 0 }}>
      <Typography variant="h4" component="h1">{title}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, maxWidth: 720 }}>{subtitle}</Typography>
    </Box>
    {action}
  </Stack>;
}

export function SectionCard({ title, subtitle, action, children }: { title: string; subtitle?: string; action?: ReactNode; children: ReactNode }) {
  return <Card><CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <Stack direction="row" spacing={2} sx={{alignItems:'center',justifyContent:'space-between',mb:2.5}}>
      <Box sx={{ minWidth: 0 }}><Typography variant="h6">{title}</Typography>{subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{subtitle}</Typography>}</Box>
      {action}
    </Stack><Divider sx={{ mb: 2.5 }} />{children}
  </CardContent></Card>;
}

export function StatusPill({ status }: { status: string }) {
  let color: 'success' | 'warning' | 'error' | 'default' = 'default';
  if (['Healthy','Active','Resolved','Live'].includes(status)) color = 'success';
  if (['Needs attention','Warning','Pending'].includes(status)) color = 'warning';
  if (['Critical','Not installed'].includes(status)) color = 'error';
  return <Chip size="small" label={status} color={color} variant="outlined" sx={{ bgcolor: 'background.paper', borderRadius: '6px' }} />;
}

export function MetricCard({ label, number, description, positive }: { label: string; number: string; description: string; positive?: boolean }) {
  return <Card sx={{ height: '100%' }}><CardContent sx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>
    <Typography variant="body2" color="text.secondary">{label}</Typography>
    <Typography sx={{ fontSize: '1.8rem', fontWeight: 750, lineHeight: 1.2, letterSpacing: '-.035em', mt: 1.25, fontVariantNumeric: 'tabular-nums' }}>{number}</Typography>
    <Typography variant="body2" sx={{ mt: 1.2, color: positive ? 'success.main' : 'text.secondary' }}>{description}</Typography>
  </CardContent></Card>;
}

export function DemoNotice() {
  return <Box sx={{ display: 'inline-flex', alignItems: 'center', borderRadius: 1, bgcolor: '#EAF4EF', color: '#386B5B', px: 1.2, py: .4, fontSize: 12, fontWeight: 700 }}>DEMO DATA</Box>;
}
