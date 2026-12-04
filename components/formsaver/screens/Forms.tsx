'use client';

import { useMemo, useState } from 'react';
import { Box, Card, CardContent, InputAdornment, MenuItem, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import SearchRounded from '@mui/icons-material/SearchRounded';
import { forms } from '../data';
import { DemoNotice, PageHeading, StatusPill } from '../ui';

export default function Forms() {
  const [query,setQuery] = useState('');
  const [platform,setPlatform] = useState('All platforms');
  const matches=useMemo(()=>forms.filter(f=>(f.name+' '+f.project).toLowerCase().includes(query.toLowerCase())&&(platform==='All platforms'||f.platform===platform)),[query,platform]);
  return <>
    <PageHeading title="Forms" subtitle="See how each form is performing across your projects." />
    <Stack direction={{xs:'column',sm:'row'}} spacing={2} sx={{alignItems:{xs:'stretch',sm:'center'},justifyContent:'space-between',mb:2.5}}><DemoNotice/><Stack direction={{xs:'column',sm:'row'}} spacing={1.2}>
      <TextField placeholder="Search forms" value={query} onChange={e=>setQuery(e.target.value)} slotProps={{input:{startAdornment:<InputAdornment position="start"><SearchRounded fontSize="small" /></InputAdornment>}}} sx={{minWidth:220}} />
      <TextField select label="Platform" value={platform} onChange={e=>setPlatform(e.target.value)} sx={{minWidth:160}}><MenuItem value="All platforms">All platforms</MenuItem><MenuItem value="Web">Web</MenuItem><MenuItem value="Mobile">Mobile</MenuItem></TextField>
    </Stack></Stack>
    <Card><CardContent sx={{p:0,'&:last-child':{pb:0}}}><TableContainer sx={{overflowX:'auto'}}><Table sx={{minWidth:830}}><TableHead><TableRow><TableCell sx={{pl:3}}>Form</TableCell><TableCell>Platform</TableCell><TableCell align="right">Starts</TableCell><TableCell align="right">Submissions</TableCell><TableCell align="right">Restores</TableCell><TableCell align="right">Errors</TableCell><TableCell sx={{pr:3}}>Health</TableCell></TableRow></TableHead><TableBody>
      {matches.map(f=><TableRow key={f.id} hover><TableCell sx={{pl:3}}><Typography sx={{fontWeight:700,fontSize:13}}>{f.name}</Typography><Typography color="text.secondary" sx={{fontSize:12}}>{f.project}</Typography></TableCell><TableCell>{f.platform}</TableCell><TableCell align="right">{f.starts.toLocaleString()}</TableCell><TableCell align="right">{f.submissions.toLocaleString()}</TableCell><TableCell align="right">{f.restores}</TableCell><TableCell align="right"><Typography color={f.errors>10?'error.main':'text.primary'}>{f.errors}</Typography></TableCell><TableCell sx={{pr:3}}><StatusPill status={f.health}/></TableCell></TableRow>)}
      {!matches.length && <TableRow><TableCell colSpan={7}><Box sx={{textAlign:'center',py:6}}><Typography sx={{fontWeight:700}}>No matching forms</Typography><Typography color="text.secondary" variant="body2">Try a different search or platform filter.</Typography></Box></TableCell></TableRow>}
    </TableBody></Table></TableContainer></CardContent></Card>
  </>;
}
