'use client';

import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Divider, Snackbar, Stack, Tab, Tabs, Typography } from '@mui/material';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import CodeOutlined from '@mui/icons-material/CodeOutlined';
import SmartphoneOutlined from '@mui/icons-material/SmartphoneOutlined';
import { DemoNotice, PageHeading } from '../ui';

const snippets = {
  web: `// Illustrative API — replace with actual FormSaver SDK when published
import { createFormSaver } from '@formsaver/sdk-web';

const saver = createFormSaver({
  projectKey: 'YOUR_PUBLIC_PROJECT_KEY',
  formKey: 'contact-enquiry',
  allowedFields: ['name', 'email', 'message'],
});

saver.attach(document.querySelector('#enquiry-form'));`,
  mobile: `// Illustrative API — replace with actual FormSaver SDK when published
import { useFormSaver } from '@formsaver/sdk-react-native';

const { draft, save, clear } = useFormSaver({
  projectKey: 'YOUR_PUBLIC_PROJECT_KEY',
  formKey: 'registration',
  allowedFields: ['name', 'email'],
});`,
};
export default function Integrations() {
  const [tab,setTab]=useState(0);
  const [notice,setNotice]=useState('');
  const snippet=tab===0?snippets.web:snippets.mobile;
  async function copy() { try {await navigator.clipboard.writeText(snippet);setNotice('Example snippet copied');}catch{setNotice('Clipboard unavailable; select the code to copy it.');} }
  return <>
    <PageHeading title="Integrations" subtitle="Connect FormSaver to your existing website or application." />
    <Box sx={{mb:2.5}}><DemoNotice/></Box>
    <Card><CardContent sx={{p:3}}>
      <Tabs value={tab} onChange={(_e,value)=>setTab(value)} sx={{mb:2}}><Tab label="Web / React" icon={<CodeOutlined fontSize="small"/>} iconPosition="start"/><Tab label="React Native" icon={<SmartphoneOutlined fontSize="small"/>} iconPosition="start"/></Tabs>
      <Divider sx={{mb:3}}/>
      <Typography variant="h6" sx={{mb:1}}>{tab===0?'Website installation':'Mobile app installation'}</Typography>
      <Typography color="text.secondary" variant="body2" sx={{mb:3}}>{tab===0?'Use the lightweight browser SDK to persist allowed form fields locally and report aggregate events.':'Use a React Native storage adapter to preserve allowed form fields across app interruptions.'}</Typography>
      <Stack spacing={1.8} sx={{mb:3}}>
        {['Create a project and register a form key','Define allowed, non-sensitive form fields','Install the SDK and configure its event callbacks','Test recovery and successful submission clearing'].map((x,i)=><Stack key={x} direction="row" spacing={1.4} sx={{alignItems:'center'}}><Box sx={{width:24,height:24,borderRadius:'50%',bgcolor:'#E2F2EC',color:'#0F766E',display:'grid',placeItems:'center',fontWeight:800,fontSize:12}}>{i+1}</Box><Typography variant="body2">{x}</Typography></Stack>)}
      </Stack>
      <Stack direction="row" sx={{alignItems:'center',justifyContent:'space-between',mb:1}}><Typography variant="body2" sx={{fontWeight:700}}>Example integration</Typography><Button size="small" startIcon={<ContentCopyOutlined />} onClick={copy}>Copy code</Button></Stack>
      <Box component="pre" sx={{m:0,overflowX:'auto',borderRadius:1.4,p:2.5,bgcolor:'#17272B',color:'#DDF3EA',fontFamily:'ui-monospace, SFMono-Regular, Menlo, monospace',fontSize:12,lineHeight:1.8}}>{snippet}</Box>
      <Alert severity="warning" variant="outlined" sx={{mt:3}}>These snippets define the intended SDK API. The SDK packages are not implemented or published by this UI starter.</Alert>
    </CardContent></Card>
    <Snackbar open={!!notice} autoHideDuration={3500} onClose={()=>setNotice('')} message={notice}/>
  </>;
}
