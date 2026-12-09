'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Avatar, Box, Button, Chip, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuRounded from '@mui/icons-material/MenuRounded';
import HelpOutlineRounded from '@mui/icons-material/HelpOutlineRounded';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import LogoutRounded from '@mui/icons-material/LogoutRounded';
import { createClient } from '@/lib/supabase/client';

const menu = [
  { label: 'Overview', path: '/app', icon: '/icons/formsaver/overview.png' },
  { label: 'Projects', path: '/app/projects', icon: '/icons/formsaver/projects.png' },
  { label: 'Forms', path: '/app/forms', icon: '/icons/formsaver/forms.png' },
  { label: 'Analytics', path: '/app/analytics', icon: '/icons/formsaver/analytics.png' },
  { label: 'Alerts', path: '/app/alerts', icon: '/icons/formsaver/alerts.png' },
  { label: 'Integrations', path: '/app/integrations', icon: '/icons/formsaver/integrations.png' },
];
const more = [
  { label: 'Billing', path: '/app/billing', icon: '/icons/formsaver/billing.png' },
  { label: 'Settings', path: '/app/settings', icon: '/icons/formsaver/settings.png' },
];
const drawerWidth = 244;

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  async function logout() {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push('/auth/login');
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  }

  const drawerContent = <Box sx={{ bgcolor: '#17272B', color: '#EEF5F2', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
    <Box sx={{ px: 2.5, pt: 3, pb: 3 }}>
      <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}>
        <Box sx={{ width: 36, height: 36, display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <Image src="/brand/formsaver-mark.png" alt="FormSaver" width={36} height={36} style={{ objectFit: 'contain' }} />
        </Box>
        <Box><Typography sx={{ fontWeight: 780, fontSize: '1.05rem', letterSpacing: '-.04em' }}>FormSaver</Typography><Typography sx={{ fontSize: 10, opacity: .62, letterSpacing: '.09em', fontWeight: 800 }}>WORKSPACE</Typography></Box>
      </Stack>
    </Box>
    <Box sx={{ mx: 1.7, px: 1.5, py: 1.3, border: '1px solid #355054', borderRadius: 1.2, mb: 2.5 }}>
      <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Box><Typography sx={{ fontSize: '.71rem', opacity: .58 }}>Current workspace</Typography><Typography sx={{ fontSize: '.82rem', fontWeight: 700, mt: .3 }}>Demo organisation</Typography></Box>
        <KeyboardArrowDownRounded fontSize="small" sx={{ opacity: .55 }} />
      </Stack>
    </Box>
    <Typography sx={{ fontSize: 10, fontWeight: 800, px: 3, pb: 1, opacity: .42, letterSpacing: '.11em' }}>WORKSPACE</Typography>
    <List sx={{ px: 1.2, py: 0 }}>{menu.map(item => {
      const active = pathname === item.path || (item.path !== '/app' && pathname.startsWith(item.path + '/'));
      return <ListItemButton key={item.path} component={Link} href={item.path} onClick={() => setOpen(false)} selected={active} sx={{ minHeight: 42, borderRadius: 1.2, mb: .4, color: active ? '#FFFFFF' : '#C3CECC', bgcolor: active ? '#2A4649' : 'transparent', '&.Mui-selected': { bgcolor: '#2A4649' }, '&:hover': { bgcolor: '#284247' } }}>
        <ListItemIcon sx={{ minWidth: 38 }}><Image src={item.icon} alt="" width={24} height={24} style={{ objectFit: 'contain' }} /></ListItemIcon><ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.85rem', lineHeight: 1.45, fontWeight: active ? 700 : 550 }} />
        {item.label === 'Alerts' && <Box sx={{ bgcolor: '#B55E4D', color: '#fff', borderRadius: '6px', fontSize: 11, px: .8, py: .1 }}>2</Box>}
      </ListItemButton>;
    })}</List>
    <Divider sx={{ borderColor: '#30474A', mx: 2, my: 2 }} />
    <Typography sx={{ fontSize: 10, fontWeight: 800, px: 3, pb: 1, opacity: .42, letterSpacing: '.11em' }}>ACCOUNT</Typography>
    <List sx={{ px: 1.2, py: 0 }}>{more.map(item => <ListItemButton key={item.path} component={Link} href={item.path} onClick={() => setOpen(false)} selected={pathname === item.path} sx={{ minHeight: 42, borderRadius: 1.2, mb: .4, color: '#C3CECC', '&.Mui-selected': { bgcolor: '#2A4649', color: '#fff' }, '&:hover': { bgcolor: '#284247' } }}>
      <ListItemIcon sx={{ minWidth: 38 }}><Image src={item.icon} alt="" width={24} height={24} style={{ objectFit: 'contain' }} /></ListItemIcon><ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.85rem', lineHeight: 1.45, fontWeight: pathname === item.path ? 700 : 550 }} />
    </ListItemButton>)}</List>
    <Box sx={{ flexGrow: 1 }} />
    <Box sx={{ px: 2.5, pb: 3, pt: 2 }}>
      <Button variant="text" component="a" href="https://mui.com/material-ui/all-components/" target="_blank" startIcon={<HelpOutlineRounded />} sx={{ justifyContent: 'flex-start', color: '#B7C8C4', textTransform: 'none', px: 0 }}>Documentation</Button>
      <Divider sx={{ borderColor: '#30474A', my: 2 }} />
      <Stack direction="row" spacing={1.2} sx={{ alignItems: 'center' }}><Avatar sx={{ width: 32, height: 32, bgcolor: '#355759', fontSize: 12 }}>FS</Avatar><Box><Typography sx={{ fontWeight: 700, fontSize: 12 }}>Workspace owner</Typography><Typography sx={{ fontSize: 11, opacity: .55 }}>Demo account</Typography></Box></Stack>
    </Box>
  </Box>;

  return <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
    {desktop ? <Drawer variant="permanent" open sx={{ width: drawerWidth, flexShrink: 0, '& .MuiDrawer-paper': { width: drawerWidth, border: 0 } }}>{drawerContent}</Drawer> : <Drawer variant="temporary" open={open} onClose={() => setOpen(false)} ModalProps={{ keepMounted: true }} sx={{ '& .MuiDrawer-paper': { width: drawerWidth, border: 0 } }}>{drawerContent}</Drawer>}
    <Box sx={{ ml: { xs: 0, md: `${drawerWidth}px` }, minHeight: '100vh' }}>
      <Box sx={{ bgcolor: '#FFFFFF', height: 72, borderBottom: '1px solid #E1E8E5', display: 'flex', alignItems: 'center', px: { xs: 2, sm: 3, lg: 4 }, gap: 2 }}>
        {!desktop && <IconButton aria-label="Open navigation" onClick={() => setOpen(true)}><MenuRounded /></IconButton>}
        <Box sx={{ flexGrow: 1 }}><Typography color="text.secondary" sx={{ fontSize: 12, fontWeight: 650 }}>Workspace / {pathname === '/app' ? 'Overview' : pathname.split('/').pop()}</Typography></Box>
        <Chip label="Demo workspace" size="small" variant="outlined" sx={{ bgcolor: '#F6FAF8', display: { xs: 'none', sm: 'inline-flex' } }} />
        <Button
          color="inherit"
          startIcon={<LogoutRounded />}
          onClick={() => void logout()}
          disabled={loggingOut}
          sx={{ color: 'text.secondary', minWidth: 0, px: { xs: 1, sm: 1.5 } }}
        >
          <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
            {loggingOut ? 'Signing out…' : 'Log out'}
          </Box>
        </Button>
        <Avatar sx={{ width: 34, height: 34, bgcolor: '#DDEFE9', color: '#11695D', fontWeight: 750, fontSize: 13 }}>FS</Avatar>
      </Box>
      <Box component="main" sx={{ maxWidth: 1440, mx: 'auto', px: { xs: 2, sm: 3, lg: 4 }, py: { xs: 3, md: 4 } }}>{children}</Box>
    </Box>
  </Box>;
}
