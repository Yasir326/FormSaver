'use client';

import Link from 'next/link';
import { Alert, Box, Button, Chip, Container, Paper, Stack, TextField, Typography } from '@mui/material';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import CheckCircleOutlineRounded from '@mui/icons-material/CheckCircleOutlineRounded';
import AutoFixHighOutlined from '@mui/icons-material/AutoFixHighOutlined';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import QueryStatsOutlined from '@mui/icons-material/QueryStatsOutlined';
import { useState } from 'react';
import { useEffect } from 'react';

export default function MarketingHome() {
  const [fields, setFields] = useState({ company: '', message: '' });
  const [restored, setRestored] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { try { const cached = localStorage.getItem('formsaver-public-demo'); if (cached) { setFields(JSON.parse(cached)); setRestored(true); } } catch { } setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem('formsaver-public-demo', JSON.stringify(fields)); } catch { } }, [fields, ready]);
  function clear() { setFields({ company: '', message: '' }); setRestored(false); try { localStorage.removeItem('formsaver-public-demo'); } catch { } }
  return <Box sx={{ minHeight: '100vh', bgcolor: '#F6F8F7' }}>
    <Box sx={{ borderBottom: '1px solid #E1E8E5', bgcolor: '#FFF' }}><Container maxWidth="lg"><Stack direction="row" sx={{ height: 76, alignItems: 'center', justifyContent: 'space-between' }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}><Box sx={{ bgcolor: '#0F766E', width: 36, height: 36, borderRadius: 1.3, display: 'grid', placeItems: 'center', color: '#fff' }}><LayersOutlined /></Box><Typography sx={{ fontWeight: 800, fontSize: 19, letterSpacing: '-.045em' }}>FormSaver</Typography></Stack>
      <Button component={Link} href="/app" variant="contained" endIcon={<ArrowForwardRounded />}>Open dashboard</Button>
    </Stack></Container></Box>
    <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.08fr 0.92fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
        <Box>
          <Chip label="FORM MONITORING & RECOVERY" sx={{ borderRadius: 1, bgcolor: '#E0F1EA', color: '#0F766E', fontWeight: 800, fontSize: 11, letterSpacing: '.04em' }} />
          <Typography component="h1" sx={{ fontSize: { xs: 40, md: 58 }, lineHeight: 1.08, fontWeight: 800, letterSpacing: '-.055em', mt: 3, maxWidth: 680 }}>Your forms fail quietly. <Box component="span" sx={{ color: '#0F766E' }}>FormSaver doesn’t.</Box></Typography>
          <Typography sx={{ fontSize: { xs: 16, md: 18 }, lineHeight: 1.7, color: '#58696C', mt: 3, maxWidth: 560 }}>Preserve progress on important forms, monitor reported submission errors and understand where customers abandon their journey.</Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}><Button component={Link} href="/app" variant="contained" size="large" endIcon={<ArrowForwardRounded />}>Explore dashboard demo</Button><Button variant="outlined" size="large" href="#demo">Try form recovery</Button></Stack>
          <Stack direction="row" spacing={2} sx={{ mt: 4, flexWrap: 'wrap' }}><Typography color="text.secondary" sx={{ fontSize: 12 }}><CheckCircleOutlineRounded sx={{ fontSize: 16, verticalAlign: 'middle', color: '#0F766E', mr: .5 }} />Web SDK</Typography><Typography color="text.secondary" sx={{ fontSize: 12 }}><CheckCircleOutlineRounded sx={{ fontSize: 16, verticalAlign: 'middle', color: '#0F766E', mr: .5 }} />React Native planned</Typography><Typography color="text.secondary" sx={{ fontSize: 12 }}><CheckCircleOutlineRounded sx={{ fontSize: 16, verticalAlign: 'middle', color: '#0F766E', mr: .5 }} />Privacy-first architecture</Typography></Stack>
        </Box>
        <Paper id="demo" variant="outlined" sx={{ p: { xs: 2.5, md: 4 }, borderRadius: 2.2, bgcolor: '#fff', boxShadow: '0 15px 40px rgba(12,45,39,.06)' }}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mb: 1 }}><Typography variant="h6">Try autosave</Typography><Chip label="Local demo" size="small" color="primary" variant="outlined" /></Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Type below, refresh the page, and see your draft return. This demo only uses this browser.</Typography>
          {restored && <Alert severity="success" sx={{ mb: 2 }}>Saved draft restored from this browser.</Alert>}
          <Stack spacing={2}>
            <TextField label="Company name" fullWidth value={fields.company} onChange={e => setFields({ ...fields, company: e.target.value })} placeholder="Your organisation" />
            <TextField label="What can we help with?" multiline minRows={3} fullWidth value={fields.message} onChange={e => setFields({ ...fields, message: e.target.value })} placeholder="Describe your form problem..." />
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}><Typography color="success.main" sx={{ fontSize: 12 }}><CheckCircleOutlineRounded sx={{ fontSize: 15, verticalAlign: 'middle', mr: .5 }} />Auto-saved in this browser</Typography><Button variant="text" size="small" onClick={clear}>Clear draft</Button></Stack>
          </Stack>
        </Paper>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3,minmax(0,1fr))' }, gap: 2, mt: 9 }}>
        {[{ icon: <AutoFixHighOutlined />, title: 'Restore progress', desc: 'Reduce the need to restart a form after a refresh or interruption.' }, { icon: <ErrorOutlineRounded />, title: 'Track reported errors', desc: 'Capture explicit SDK events when a form reports a failed submission.' }, { icon: <QueryStatsOutlined />, title: 'Understand completion', desc: 'Use privacy-conscious event counts to spot drop-offs and trends.' }].map(x => <Paper key={x.title} variant="outlined" sx={{ p: 3, borderRadius: 2 }}><Box sx={{ width: 44, height: 44, borderRadius: 1.5, display: 'grid', placeItems: 'center', bgcolor: '#E0F1EA', color: '#0F766E', mb: 2 }}>{x.icon}</Box><Typography variant="h6" sx={{ mb: 1 }}>{x.title}</Typography><Typography variant="body2" color="text.secondary">{x.desc}</Typography></Paper>)}
      </Box>
      <Typography color="text.secondary" align="center" sx={{ mt: 6, fontSize: 12 }}>UI prototype. Dashboard figures are examples; real monitoring, SDK and paid features require backend integration.</Typography>
    </Container>
  </Box>;
}
