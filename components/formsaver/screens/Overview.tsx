'use client';

import Link from 'next/link';
import { Alert, Box, Button, Card, CardContent, Chip, LinearProgress, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ErrorOutlineRounded from '@mui/icons-material/ErrorOutlineRounded';
import { forms, initialAlerts, weeklyTrend } from '../data';
import { DemoNotice, MetricCard, PageHeading, SectionCard, StatusPill } from '../ui';

export default function Overview() {
  return <>
    <PageHeading title="Overview" subtitle="Monitor form performance and recover interrupted journeys." action={<Button component={Link} href="/app/projects" variant="contained" startIcon={<AddRounded />}>Add project</Button>} />
    <Stack direction={{xs:'column',md:'row'}} spacing={1.5} sx={{ mb:3, justifyContent:'space-between', alignItems:{xs:'flex-start',md:'center'} }}>
      <DemoNotice />
      <Typography variant="body2" color="text.secondary">Last 7 days · Sample metrics</Typography>
    </Stack>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'repeat(2,minmax(0,1fr))',xl:'repeat(4,minmax(0,1fr))'},gap:2.1,mb:3}}>
      <MetricCard label="Form starts" number="7,017" description="+12.4% vs previous week" positive />
      <MetricCard label="Successful submissions" number="5,069" description="72.2% completion rate" />
      <MetricCard label="Drafts restored" number="568" description="8.1% of form starts" positive />
      <MetricCard label="Submission errors" number="34" description="Across 3 of 5 tracked forms" />
    </Box>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',lg:'minmax(0,1.7fr) minmax(275px,1fr)'},gap:2.2,mb:3}}>
      <SectionCard title="Form activity" subtitle="Starts compared with successful submissions" action={<Chip size="small" label="7 days" variant="outlined" />}>
        <Stack direction="row" spacing={2.5} sx={{mb:2}}><Stack direction="row" spacing={.8} sx={{alignItems:'center'}}><Box sx={{width:10,height:10,borderRadius:.5,bgcolor:'#0F766E'}}/><Typography variant="caption">Starts</Typography></Stack><Stack direction="row" spacing={.8} sx={{alignItems:'center'}}><Box sx={{width:10,height:10,borderRadius:.5,bgcolor:'#9FD3C7'}}/><Typography variant="caption">Submissions</Typography></Stack></Stack>
        <Box sx={{height:240,display:'flex',alignItems:'flex-end',justifyContent:'space-around',gap:1,borderBottom:'1px solid #DCE6E2',pt:1}}>
          {weeklyTrend.map(t=><Stack key={t.day} spacing={1} sx={{height:'100%',alignItems:'center',justifyContent:'flex-end',flex:1}}>
            <Stack direction="row" spacing={.4} sx={{alignItems:'flex-end',height:'100%',width:'100%',justifyContent:'center'}}>
              <Box title={`${t.day}: ${t.starts} starts`} sx={{width:'30%',height:`${t.starts}%`,minWidth:9,bgcolor:'#0F766E',borderRadius:'4px 4px 0 0'}} />
              <Box title={`${t.day}: ${t.submissions} submissions`} sx={{width:'30%',height:`${t.submissions}%`,minWidth:9,bgcolor:'#9FD3C7',borderRadius:'4px 4px 0 0'}} />
            </Stack><Typography color="text.secondary" sx={{fontSize:11}}>{t.day}</Typography>
          </Stack>)}
        </Box>
      </SectionCard>
      <SectionCard title="Form health" subtitle="Current status across your projects">
        <Stack spacing={2.5} sx={{pt:.5}}>
          <Box><Stack direction="row" sx={{justifyContent:'space-between',mb:1}}><Typography sx={{fontWeight:650,fontSize:13}}>Healthy forms</Typography><Typography sx={{fontWeight:700,fontSize:13}}>3 of 5</Typography></Stack><LinearProgress variant="determinate" value={60} color="success" sx={{height:8,borderRadius:10,bgcolor:'#E6F2EC'}} /></Box>
          <Box><Stack direction="row" sx={{justifyContent:'space-between',mb:1}}><Typography sx={{fontWeight:650,fontSize:13}}>Forms needing attention</Typography><Typography sx={{fontWeight:700,fontSize:13}}>2 of 5</Typography></Stack><LinearProgress variant="determinate" value={40} color="warning" sx={{height:8,borderRadius:10,bgcolor:'#F8EFD9'}} /></Box>
          <Alert severity="warning" variant="outlined" sx={{fontSize:12}}>2 forms have elevated submission errors in this demo.</Alert>
          <Button component={Link} href="/app/alerts" size="small" endIcon={<ArrowForwardRounded />} sx={{alignSelf:'flex-start',px:0}}>Review alerts</Button>
        </Stack>
      </SectionCard>
    </Box>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',xl:'minmax(0,1.7fr) minmax(280px,1fr)'},gap:2.2}}>
      <SectionCard title="Tracked forms" subtitle="Performance of your most active forms" action={<Button component={Link} href="/app/forms" size="small" endIcon={<ArrowForwardRounded />}>View all</Button>}>
        <TableContainer sx={{overflowX:'auto'}}><Table size="small" sx={{minWidth:520}}><TableHead><TableRow><TableCell>Form</TableCell><TableCell>Starts</TableCell><TableCell>Completion</TableCell><TableCell>Health</TableCell></TableRow></TableHead><TableBody>
          {forms.slice(0,4).map(f=><TableRow key={f.id} hover><TableCell><Typography sx={{fontSize:13,fontWeight:700}}>{f.name}</Typography><Typography variant="caption" color="text.secondary">{f.project}</Typography></TableCell><TableCell>{f.starts.toLocaleString()}</TableCell><TableCell>{Math.round(f.submissions/f.starts*100)}%</TableCell><TableCell><StatusPill status={f.health}/></TableCell></TableRow>)}
        </TableBody></Table></TableContainer>
      </SectionCard>
      <SectionCard title="Recent alerts" subtitle="Items that may need review" action={<Button component={Link} href="/app/alerts" size="small">View all</Button>}>
        <Stack spacing={2}>{initialAlerts.slice(0,3).map(a=><Stack key={a.id} direction="row" spacing={1.3} sx={{alignItems:'flex-start'}}><ErrorOutlineRounded sx={{fontSize:19,color:a.severity==='Critical'?'error.main':'warning.main',mt:.1}}/><Box><Typography sx={{fontSize:13,fontWeight:650}}>{a.title}</Typography><Typography color="text.secondary" sx={{fontSize:12}}>{a.project} · {a.time}</Typography></Box></Stack>)}</Stack>
      </SectionCard>
    </Box>
  </>;
}
