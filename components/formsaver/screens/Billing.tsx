'use client';

import { Alert, Box, Button, Card, CardContent, Chip, Divider, Stack, Typography } from '@mui/material';
import CheckRounded from '@mui/icons-material/CheckRounded';
import { DemoNotice, PageHeading } from '../ui';

const plans=[
  {name:'Starter',monthly:'$19',annual:'$190',features:['1 web or mobile project','Autosave and restore','Basic aggregate analytics','Email support']},
  {name:'Growth',monthly:'$49',annual:'$490',features:['Up to 5 projects','Submission error monitoring','Form health notifications','90-day analytics']},
  {name:'Agency',monthly:'$149',annual:'$1,490',features:['Up to 25 client projects','Workspace management','Client-facing reports','Priority support']},
];
export default function Billing() {
  return <>
    <PageHeading title="Billing" subtitle="Choose the right plan as your forms and projects grow." />
    <Box sx={{mb:2.5}}><DemoNotice/></Box>
    <Alert severity="info" variant="outlined" sx={{mb:3}}>Pricing is illustrative. Stripe Checkout is not connected to these buttons yet.</Alert>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',md:'repeat(3,minmax(0,1fr))'},gap:2.2}}>
      {plans.map((p,i)=><Card key={p.name} sx={{borderColor:i===1?'primary.main':'divider',borderWidth:i===1?2:1}}><CardContent sx={{p:3,'&:last-child':{pb:3}}}>
        <Stack direction="row" sx={{alignItems:'center',justifyContent:'space-between'}}><Typography variant="h6">{p.name}</Typography>{i===1&&<Chip label="Popular" color="primary" size="small"/>}</Stack>
        <Stack direction="row" spacing={.5} sx={{alignItems:'baseline',mt:2}}><Typography sx={{fontWeight:800,fontSize:31,letterSpacing:'-.06em'}}>{p.monthly}</Typography><Typography color="text.secondary">/ month</Typography></Stack>
        <Typography variant="body2" color="text.secondary" sx={{mt:.5}}>or {p.annual} paid annually</Typography>
        <Divider sx={{my:3}}/><Stack spacing={1.7}>{p.features.map(f=><Stack key={f} direction="row" spacing={1.1}><CheckRounded sx={{fontSize:17,color:'primary.main'}}/><Typography sx={{fontSize:13}}>{f}</Typography></Stack>)}</Stack>
        <Button fullWidth disabled variant="contained" sx={{mt:3.5}}>Connect Stripe to activate</Button>
      </CardContent></Card>)}
    </Box>
  </>;
}
