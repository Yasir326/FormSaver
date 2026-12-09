'use client';

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Alert, Box, Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, InputLabel, MenuItem, Select, Snackbar, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddRounded from '@mui/icons-material/AddRounded';
import LanguageOutlined from '@mui/icons-material/LanguageOutlined';
import SmartphoneOutlined from '@mui/icons-material/SmartphoneOutlined';
import { createProject } from '@/app/app/projects/actions';
import type { ProjectRow } from '@/lib/projects';
import { PageHeading, StatusPill } from '../ui';

export default function Projects({ initialProjects }: { initialProjects: ProjectRow[] }) {
  const router = useRouter();
  const [dialog, setDialog] = useState(false);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [platform, setPlatform] = useState<'Web' | 'Mobile'>('Web');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [pending, startTransition] = useTransition();

  function addProject() {
    if (!name.trim() || pending) return;
    setError('');
    startTransition(async () => {
      const result = await createProject({ name, domain, platform });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setDialog(false);
      setName('');
      setDomain('');
      setPlatform('Web');
      setNotice('Project saved to your workspace.');
      router.refresh();
    });
  }

  return <>
    <PageHeading title="Projects" subtitle="Manage the websites and mobile apps using FormSaver." action={<Button variant="contained" startIcon={<AddRounded/>} onClick={()=>setDialog(true)}>New project</Button>} />
    <Stack direction="row" sx={{alignItems:'center',justifyContent:'space-between',mb:2}}><Typography color="text.secondary" variant="body2">{initialProjects.length} projects</Typography></Stack>
    <Card><CardContent sx={{px:0,py:0,'&:last-child':{pb:0}}}><TableContainer sx={{overflowX:'auto'}}><Table sx={{minWidth:650}}><TableHead><TableRow><TableCell sx={{pl:3}}>Project</TableCell><TableCell>Platform</TableCell><TableCell>Forms</TableCell><TableCell>Status</TableCell><TableCell align="right" sx={{pr:3}}>Next step</TableCell></TableRow></TableHead><TableBody>
    {initialProjects.map(p=><TableRow key={p.id} hover><TableCell sx={{pl:3}}><Stack direction="row" spacing={1.5} sx={{alignItems:'center'}}><Box sx={{width:38,height:38,display:'grid',placeItems:'center',bgcolor:'#EFF6F3',color:'primary.main',borderRadius:1.5}}>{p.platform==='Web'?<LanguageOutlined/>:<SmartphoneOutlined/>}</Box><Box><Typography component={Link} href={`/app/projects/${p.id}`} sx={{fontWeight:700,fontSize:13,color:"inherit",textDecoration:"none","&:hover":{textDecoration:"underline"}}}>{p.name}</Typography><Typography color="text.secondary" sx={{fontSize:12}}>{p.domain || 'Not configured'}</Typography></Box></Stack></TableCell><TableCell>{p.platform}</TableCell><TableCell>{p.forms}</TableCell><TableCell><StatusPill status={p.status}/></TableCell><TableCell align="right" sx={{pr:3}}><Button component={Link} href={`/app/projects/${p.id}`} size="small">View project</Button></TableCell></TableRow>)}
    {!initialProjects.length && <TableRow><TableCell colSpan={5}><Box sx={{textAlign:'center',py:6}}><Typography sx={{fontWeight:700}}>No projects yet</Typography><Typography color="text.secondary" variant="body2">Create your first project to start connecting forms.</Typography></Box></TableCell></TableRow>}
    </TableBody></Table></TableContainer></CardContent></Card>
    <Dialog open={dialog} onClose={() => !pending && setDialog(false)} fullWidth maxWidth="sm">
      <DialogTitle sx={{ fontWeight: 750 }}>Add a project</DialogTitle>
      <DialogContent
        sx={{
          // Override MUI's DialogTitle + DialogContent padding-top: 0 rule.
          pt: '8px !important',
          pb: 1,
          overflow: 'visible',
        }}
      >
        <Stack spacing={3}>
          <Typography variant="body2" color="text.secondary">
            A project represents one website or mobile application. New projects are saved to your FormSaver workspace in Supabase.
          </Typography>
          {error && <Alert severity="error">{error}</Alert>}
          <TextField
            label="Project name"
            placeholder="e.g. Customer portal"
            required
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            disabled={pending}
          />
          <TextField
            label="Website domain or app identifier"
            placeholder="e.g. example.com"
            fullWidth
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            disabled={pending}
          />
          <FormControl fullWidth size="small">
            <InputLabel id="project-platform-label">Platform</InputLabel>
            <Select
              labelId="project-platform-label"
              label="Platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value as 'Web' | 'Mobile')}
              disabled={pending}
            >
              <MenuItem value="Web">Website</MenuItem>
              <MenuItem value="Mobile">React Native mobile app</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2.5 }}>
        <Button onClick={() => setDialog(false)} color="inherit" disabled={pending}>Cancel</Button>
        <Button variant="contained" disabled={!name.trim() || pending} onClick={addProject}>
          {pending ? 'Saving…' : 'Add project'}
        </Button>
      </DialogActions>
    </Dialog>
    <Snackbar open={!!notice} autoHideDuration={5000} onClose={()=>setNotice('')} message={notice} />
  </>;
}
