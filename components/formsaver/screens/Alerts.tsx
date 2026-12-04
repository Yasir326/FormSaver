'use client';

import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Divider, Stack, Typography } from '@mui/material';
import CheckRounded from '@mui/icons-material/CheckRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import { initialAlerts } from '../data';
import { DemoNotice, PageHeading, StatusPill } from '../ui';

export default function Alerts() {
  const [acknowledged,setAcknowledged] = useState<number[]>([]);
  return <>
    <PageHeading title="Alerts" subtitle="Review problems reported by your form integrations." />
    <Stack direction="row" spacing={2} sx={{alignItems:'center',mb:2.5}}><DemoNotice/><Typography variant="body2" color="text.secondary">{initialAlerts.length-acknowledged.length} open alerts</Typography></Stack>
    <Alert severity="info" variant="outlined" sx={{mb:3}}>FormSaver detects the errors your SDK reports. It cannot guarantee detection of every failure without explicit form instrumentation.</Alert>
    <Card><CardContent sx={{p:0,'&:last-child':{pb:0}}}>
      {initialAlerts.map((a,i)=><Box key={a.id}><Stack direction={{xs:'column',sm:'row'}} spacing={2} sx={{p:2.7,alignItems:{xs:'stretch',sm:'center'}}}>
        <Box sx={{width:42,height:42,flexShrink:0,borderRadius:2,display:'grid',placeItems:'center',bgcolor:acknowledged.includes(a.id)?'#ECF7F0':a.severity==='Critical'?'#FBEFF0':'#FCF5E7',color:acknowledged.includes(a.id)?'#25825B':a.severity==='Critical'?'error.main':'warning.main'}}><ErrorOutlineRounded/></Box>
        <Box sx={{flex:1}}><Stack direction="row" spacing={1} sx={{flexWrap:'wrap',alignItems:'center'}}><Typography sx={{fontSize:14,fontWeight:750}}>{a.title}</Typography><StatusPill status={acknowledged.includes(a.id)?'Resolved':a.severity}/></Stack><Typography color="text.secondary" variant="body2" sx={{mt:.5}}>{a.project} · {a.form} · {a.time}</Typography></Box>
        <Button variant="outlined" size="small" startIcon={<CheckRounded/>} disabled={acknowledged.includes(a.id)} onClick={()=>setAcknowledged(old=>[...old,a.id])}>{acknowledged.includes(a.id)?'Acknowledged':'Acknowledge'}</Button>
      </Stack>{i<initialAlerts.length-1&&<Divider/>}</Box>)}
    </CardContent></Card>
    <Typography color="text.secondary" sx={{fontSize:12,mt:2}}>Demo acknowledgements are local to this page. Connect your database to persist alert state.</Typography>
  </>;
}
