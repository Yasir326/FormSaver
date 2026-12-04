'use client';

import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Divider, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material';
import { DemoNotice, PageHeading } from '../ui';

export default function Settings() {
  const [name,setName]=useState('Demo organisation');
  const [retention,setRetention]=useState('7');
  const [alerts,setAlerts]=useState(true);
  const [cloud,setCloud]=useState(false);
  return <>
    <PageHeading title="Settings" subtitle="Configure your workspace and privacy defaults." />
    <Box sx={{mb:2.5}}><DemoNotice/></Box>
    <Box sx={{maxWidth:760}}><Card><CardContent sx={{p:3,'&:last-child':{pb:3}}}>
      <Typography variant="h6" sx={{mb:.5}}>Workspace</Typography><Typography variant="body2" color="text.secondary" sx={{mb:3}}>Details used to identify your organisation.</Typography>
      <TextField fullWidth label="Workspace name" value={name} onChange={e=>setName(e.target.value)}/>
      <Divider sx={{my:3}}/>
      <Typography variant="h6" sx={{mb:.5}}>Data and privacy</Typography><Typography variant="body2" color="text.secondary" sx={{mb:2}}>The MVP should save only explicitly allowed fields, with privacy controls enforced in your API and SDK.</Typography>
      <TextField sx={{maxWidth:220}} select slotProps={{select:{native:true}}} label="Draft retention" value={retention} onChange={e=>setRetention(e.target.value)}><option value="1">1 day</option><option value="7">7 days</option><option value="30">30 days</option></TextField>
      <Box sx={{mt:2}}><FormControlLabel control={<Switch checked={cloud} onChange={e=>setCloud(e.target.checked)}/>} label="Enable optional cloud sync (requires appropriate consent and field policy)" /></Box>
      <Divider sx={{my:3}}/>
      <Typography variant="h6" sx={{mb:1}}>Notifications</Typography><FormControlLabel control={<Switch checked={alerts} onChange={e=>setAlerts(e.target.checked)}/>} label="Send workspace form health alerts"/>
      <Alert severity="info" variant="outlined" sx={{mt:3}}>These are display-only controls. Saving production settings requires authenticated Supabase writes with RLS and permission checks.</Alert>
      <Button variant="contained" disabled sx={{mt:3}}>Connect database to save</Button>
    </CardContent></Card></Box>
  </>;
}
