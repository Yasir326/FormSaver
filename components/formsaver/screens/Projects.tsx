'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Box, Button, Card, CardContent, Chip, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Snackbar, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import SmartphoneOutlined from '@mui/icons-material/SmartphoneOutlined';
import { initialProjects } from '../data';
import { DemoNotice, PageHeading, StatusPill } from '../ui';

type Project = typeof initialProjects[number];
export default function Projects() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [dialog, setDialog] = useState(false);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [platform, setPlatform] = useState('Web');
  const [notice, setNotice] = useState('');
  useEffect(() => { try { const saved = localStorage.getItem('formsaver-demo-projects'); if (saved) setProjects(JSON.parse(saved)); } catch {} }, []);
  function addProject() {
    if (!name.trim()) return;
    const next:Project = {id: String(Date.now()),name:name.trim(),domain:domain.trim() || 'Not configured',platform,forms:0,status:'Pending'};
    setProjects(old => {const updated=[next,...old]; localStorage.setItem('formsaver-demo-projects',JSON.stringify(updated));return updated;});
    setDialog(false);setName('');setDomain('');setPlatform('Web');setNotice('Demo project added locally. Connect Supabase to save it for real.');
  }
  return <>
    <PageHeading title="Projects" subtitle="Manage the websites and mobile apps using FormSaver." action={<Button variant="contained" startIcon={<AddRounded/>} onClick={()=>setDialog(true)}>New project</Button>} />
    <Stack direction="row" sx={{alignItems:'center',justifyContent:'space-between',mb:2}}><DemoNotice/><Typography color="text.secondary" variant="body2">{projects.length} projects</Typography></Stack>
    <Card><CardContent sx={{px:0,py:0,'&:last-child':{pb:0}}}><TableContainer sx={{overflowX:'auto'}}><Table sx={{minWidth:650}}><TableHead><TableRow><TableCell sx={{pl:3}}>Project</TableCell><TableCell>Platform</TableCell><TableCell>Forms</TableCell><TableCell>Status</TableCell><TableCell align="right" sx={{pr:3}}>Next step</TableCell></TableRow></TableHead><TableBody>
    {projects.map(p=><TableRow key={p.id} hover><TableCell sx={{pl:3}}><Stack direction="row" spacing={1.5} sx={{alignItems:'center'}}><Box sx={{width:38,height:38,display:'grid',placeItems:'center',bgcolor:'#EFF6F3',color:'primary.main',borderRadius:1.5}}>{p.platform==='Web'?<LanguageOutlined/>:<SmartphoneOutlined/>}</Box><Box><Typography sx={{fontWeight:700,fontSize:13}}>{p.name}</Typography><Typography color="text.secondary" sx={{fontSize:12}}>{p.domain}</Typography></Box></Stack></TableCell><TableCell>{p.platform}</TableCell><TableCell>{p.forms}</TableCell><TableCell><StatusPill status={p.status}/></TableCell><TableCell align="right" sx={{pr:3}}><Button component={Link} href="/app/integrations" size="small">View setup</Button></TableCell></TableRow>)}
    </TableBody></Table></TableContainer></CardContent></Card>
    <Dialog open={dialog} onClose={()=>setDialog(false)} fullWidth maxWidth="sm"><DialogTitle sx={{fontWeight:750}}>Add a project</DialogTitle><DialogContent><Typography variant="body2" color="text.secondary" sx={{mb:3}}>A project represents one website or mobile application. This demo stores new projects only in your browser.</Typography><Stack spacing={2}>
      <TextField label="Project name" placeholder="e.g. Customer portal" required value={name} onChange={e=>setName(e.target.value)} autoFocus />
      <TextField label="Website domain or app identifier" placeholder="e.g. example.com" value={domain} onChange={e=>setDomain(e.target.value)}/>
      <FormControl size="small"><InputLabel>Platform</InputLabel><Select label="Platform" value={platform} onChange={e=>setPlatform(String(e.target.value))}><MenuItem value="Web">Website</MenuItem><MenuItem value="Mobile">React Native mobile app</MenuItem></Select></FormControl>
    </Stack></DialogContent><DialogActions sx={{p:2.5}}><Button onClick={()=>setDialog(false)} color="inherit">Cancel</Button><Button variant="contained" disabled={!name.trim()} onClick={addProject}>Add project</Button></DialogActions></Dialog>
    <Snackbar open={!!notice} autoHideDuration={5000} onClose={()=>setNotice('')} message={notice} />
  </>;
}
