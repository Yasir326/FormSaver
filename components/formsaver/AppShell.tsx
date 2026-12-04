'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Avatar, Box, Button, Chip, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography, useMediaQuery, useTheme } from '@mui/material';
import DashboardOutlined from '@mui/icons-material/DashboardOutlined';
import FolderOutlined from '@mui/icons-material/FolderOutlined';
import DescriptionOutlined from '@mui/icons-material/DescriptionOutlined';
import QueryStatsOutlined from '@mui/icons-material/QueryStatsOutlined';
import NotificationsNoneOutlined from '@mui/icons-material/NotificationsNoneOutlined';
import IntegrationInstructionsOutlined from '@mui/icons-material/IntegrationInstructionsOutlined';
import SettingsOutlined from '@mui/icons-material/SettingsOutlined';
import CreditCardOutlined from '@mui/icons-material/CreditCardOutlined';
import MenuRounded from '@mui/icons-material/MenuRounded';
import HelpOutlineRounded from '@mui/icons-material/HelpOutlineRounded';
import LayersOutlined from '@mui/icons-material/LayersOutlined';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';

const menu = [
  { label:'Overview', path:'/app', icon: <DashboardOutlined fontSize="small" /> },
  { label:'Projects', path:'/app/projects', icon: <FolderOutlined fontSize="small" /> },
  { label:'Forms', path:'/app/forms', icon: <DescriptionOutlined fontSize="small" /> },
  { label:'Analytics', path:'/app/analytics', icon: <QueryStatsOutlined fontSize="small" /> },
  { label:'Alerts', path:'/app/alerts', icon: <NotificationsNoneOutlined fontSize="small" /> },
  { label:'Integrations', path:'/app/integrations', icon: <IntegrationInstructionsOutlined fontSize="small" /> },
];
const more = [
  { label:'Billing', path:'/app/billing', icon: <CreditCardOutlined fontSize="small" /> },
  { label:'Settings', path:'/app/settings', icon: <SettingsOutlined fontSize="small" /> },
];
const drawerWidth = 244;

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up('md'));

  const drawerContent = <Box sx={{ bgcolor: '#17272B', color: '#EEF5F2', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
    <Box sx={{ px: 2.5, pt: 3, pb: 3 }}>
      <Stack direction="row" spacing={1.2} alignItems="center">
        <Box sx={{ bgcolor: '#2FA28F', width: 36, height: 36, borderRadius: '9px', display: 'grid', placeItems: 'center' }}><LayersOutlined /></Box>
        <Box><Typography fontWeight={780} fontSize="1.05rem" letterSpacing="-.04em">FormSaver</Typography><Typography sx={{ fontSize: 10, opacity: .62, letterSpacing: '.09em', fontWeight: 800 }}>WORKSPACE</Typography></Box>
      </Stack>
    </Box>
    <Box sx={{ mx: 1.7, px: 1.5, py: 1.3, border: '1px solid #355054', borderRadius: 1.2, mb: 2.5 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between">
        <Box><Typography fontSize=".71rem" sx={{ opacity:.58 }}>Current workspace</Typography><Typography fontSize=".82rem" fontWeight={700} mt={.3}>Demo organisation</Typography></Box>
        <KeyboardArrowDownRounded fontSize="small" sx={{ opacity: .55 }} />
      </Stack>
    </Box>
    <Typography sx={{ fontSize: 10, fontWeight: 800, px: 3, pb: 1, opacity: .42, letterSpacing: '.11em' }}>WORKSPACE</Typography>
    <List sx={{ px: 1.2, py: 0 }}>{menu.map(item => {
      const active = pathname === item.path || (item.path !== '/app' && pathname.startsWith(item.path + '/'));
      return <ListItemButton key={item.path} component={Link} href={item.path} onClick={() => setOpen(false)} selected={active} sx={{ minHeight: 42, borderRadius: 1.2, mb: .4, color: active ? '#FFFFFF' : '#C3CECC', bgcolor: active ? '#2A4649' : 'transparent', '&.Mui-selected': { bgcolor: '#2A4649' }, '&:hover':{bgcolor:'#284247'} }}>
        <ListItemIcon sx={{ minWidth: 38, color: active ? '#52D3B9' : '#91A7A6' }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} primaryTypographyProps={{fontWeight:active?700:550,fontSize:'.85rem'}} />
        {item.label === 'Alerts' && <Box sx={{ bgcolor:'#B55E4D', color:'#fff', borderRadius:'6px', fontSize:11, px:.8, py:.1 }}>2</Box>}
      </ListItemButton>;
    })}</List>
    <Divider sx={{ borderColor: '#30474A', mx: 2, my: 2 }} />
    <Typography sx={{ fontSize: 10, fontWeight: 800, px: 3, pb: 1, opacity: .42, letterSpacing: '.11em' }}>ACCOUNT</Typography>
    <List sx={{ px: 1.2, py: 0 }}>{more.map(item => <ListItemButton key={item.path} component={Link} href={item.path} onClick={() => setOpen(false)} selected={pathname === item.path} sx={{ minHeight: 42, borderRadius: 1.2, mb: .4, color:'#C3CECC', '&.Mui-selected': {bgcolor:'#2A4649',color:'#fff'}, '&:hover':{bgcolor:'#284247'} }}>
      <ListItemIcon sx={{ minWidth:38, color:'#91A7A6' }}>{item.icon}</ListItemIcon><ListItemText primary={item.label} primaryTypographyProps={{fontSize:'.85rem'}} />
    </ListItemButton>)}</List>
    <Box sx={{ flexGrow: 1 }} />
    <Box sx={{ px: 2.5, pb: 3, pt: 2 }}>
      <Button variant="text" component="a" href="https://mui.com/material-ui/all-components/" target="_blank" startIcon={<HelpOutlineRounded />} sx={{ justifyContent:'flex-start', color:'#B7C8C4', textTransform:'none', px:0 }}>Documentation</Button>
      <Divider sx={{ borderColor: '#30474A', my: 2 }} />
      <Stack direction="row" spacing={1.2} alignItems="center"><Avatar sx={{ width:32,height:32,bgcolor:'#355759',fontSize:12 }}>FS</Avatar><Box><Typography fontWeight={700} fontSize={12}>Workspace owner</Typography><Typography fontSize={11} sx={{opacity:.55}}>Demo account</Typography></Box></Stack>
    </Box>
  </Box>;

  return <Box sx={{ bgcolor:'background.default', minHeight:'100vh' }}>
    {desktop ? <Drawer variant="permanent" open sx={{ width:drawerWidth, flexShrink:0, '& .MuiDrawer-paper': {width:drawerWidth,border:0} }}>{drawerContent}</Drawer> : <Drawer variant="temporary" open={open} onClose={()=>setOpen(false)} ModalProps={{keepMounted:true}} sx={{ '& .MuiDrawer-paper': {width:drawerWidth,border:0} }}>{drawerContent}</Drawer>}
    <Box sx={{ ml: {xs:0,md:`${drawerWidth}px`}, minHeight:'100vh' }}>
      <Box sx={{ bgcolor:'#FFFFFF', height:72, borderBottom:'1px solid #E1E8E5', display:'flex', alignItems:'center', px:{xs:2,sm:3,lg:4}, gap:2 }}>
        {!desktop && <IconButton aria-label="Open navigation" onClick={()=>setOpen(true)}><MenuRounded /></IconButton>}
        <Box sx={{ flexGrow:1 }}><Typography fontSize={12} color="text.secondary" fontWeight={650}>Workspace / {pathname === '/app' ? 'Overview' : pathname.split('/').pop()}</Typography></Box>
        <Chip label="Demo workspace" size="small" variant="outlined" sx={{ bgcolor:'#F6FAF8', display:{xs:'none',sm:'inline-flex'} }} />
        <Avatar sx={{width:34,height:34,bgcolor:'#DDEFE9',color:'#11695D',fontWeight:750,fontSize:13}}>FS</Avatar>
      </Box>
      <Box component="main" sx={{maxWidth:1440, mx:'auto', px:{xs:2,sm:3,lg:4},py:{xs:3,md:4} }}>{children}</Box>
    </Box>
  </Box>;
}
