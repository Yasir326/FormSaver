'use client';

import { CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material';
import { formSaverTheme } from '@/theme/formsaverTheme';

export default function AppThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={formSaverTheme}>
      <GlobalStyles styles="@layer theme, base, mui, components, utilities;" />
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
