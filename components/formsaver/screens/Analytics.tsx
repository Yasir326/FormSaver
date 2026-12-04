'use client';

import { Box, Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { weeklyTrend } from '../data';
import { DemoNotice, MetricCard, PageHeading, SectionCard } from '../ui';

const journey=[{name:'Form started',n:7017},{name:'Entered details',n:6254},{name:'Reached final step',n:5415},{name:'Submitted successfully',n:5069}];
export default function Analytics() {
  return <>
    <PageHeading title="Analytics" subtitle="Understand where people stop and how recovery is performing." />
    <Box sx={{mb:2.5}}><DemoNotice/></Box>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'repeat(2,minmax(0,1fr))',lg:'repeat(4,minmax(0,1fr))'},gap:2,mb:3}}>
      <MetricCard label="Completion rate" number="72.2%" description="Share of started journeys" />
      <MetricCard label="Restoration rate" number="8.1%" description="Drafts restored after interruption" />
      <MetricCard label="Error events" number="34" description="Explicit SDK error events" />
      <MetricCard label="Active forms" number="5" description="Across four sample projects" />
    </Box>
    <Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',lg:'1fr 1fr'},gap:2}}>
      <SectionCard title="Journey funnel" subtitle="Example aggregate counts (no form values collected)"><Stack spacing={2.5}>
        {journey.map((j,i)=><Box key={j.name}><Stack direction="row" sx={{justifyContent:'space-between',mb:1}}><Typography sx={{fontSize:13,fontWeight:650}}>{j.name}</Typography><Typography sx={{fontSize:13,fontWeight:700}}>{j.n.toLocaleString()}</Typography></Stack><Box sx={{height:13,bgcolor:'#EDF2EF',borderRadius:1,overflow:'hidden'}}><Box sx={{width:`${j.n/journey[0].n*100}%`,height:'100%',borderRadius:1,bgcolor:i===3?'#0F766E':'#85C4B6'}} /></Box></Box>)}
        <Typography color="text.secondary" sx={{fontSize:12}}>Funnel stages must be explicitly instrumented by the host application.</Typography>
      </Stack></SectionCard>
      <SectionCard title="Daily traffic" subtitle="Example starts and submissions"><Stack direction="row" spacing={2} sx={{mb:2}}><Chip size="small" label="Starts" sx={{bgcolor:'#D7EFEB',color:'#0F766E'}}/><Chip size="small" label="Submissions" sx={{bgcolor:'#F0F4F2',color:'#617174'}}/></Stack><Stack spacing={2.3}>
        {weeklyTrend.map(t=><Stack key={t.day} direction="row" spacing={1.5} sx={{alignItems:'center'}}><Typography sx={{width:36,fontSize:12,color:'text.secondary'}}>{t.day}</Typography><Box sx={{flex:1}}><Box sx={{height:11,bgcolor:'#EAF2EF',borderRadius:.5,overflow:'hidden'}}><Box sx={{height:'100%',width:`${t.starts}%`,bgcolor:'#0F766E',borderRadius:.5}} /></Box><Box sx={{height:7,mt:.5,bgcolor:'#F1F4F2',borderRadius:.5,overflow:'hidden'}}><Box sx={{height:'100%',width:`${t.submissions}%`,bgcolor:'#9CD6C8',borderRadius:.5}} /></Box></Box><Typography sx={{fontSize:12,minWidth:26}}>{t.starts}</Typography></Stack>)}
      </Stack></SectionCard>
    </Box>
  </>;
}
