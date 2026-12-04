'use client';

import { CssBaseline, ThemeProvider } from '@mui/material';
import { formSaverTheme } from '@/theme/formsaverTheme';

export default function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={formSaverTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
