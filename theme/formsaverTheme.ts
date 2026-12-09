'use client';

import { createTheme } from '@mui/material/styles';

export const formSaverTheme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: '#0F766E', dark: '#115E59', light: '#DDF3ED', contrastText: '#FFFFFF' },
    secondary: { main: '#23373B' },
    background: { default: '#F5F7F6', paper: '#FFFFFF' },
    text: { primary: '#18272C', secondary: '#67767A' },
    divider: '#E1E8E5',
    success: { main: '#25825B' },
    warning: { main: '#C58A27' },
    error: { main: '#C44D55' },
    info: { main: '#447B9D' },
  },
  shape: { borderRadius: 10 },
  // Use the same self-hosted Geist font as the Next.js root layout.
  // Keep the type scale and line heights consistent across MUI and the rest of the app.
  typography: {
    fontFamily: 'var(--font-geist-sans), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: { fontSize: '2.5rem', lineHeight: 1.15, fontWeight: 750, letterSpacing: '-0.04em' },
    h2: { fontSize: '2rem', lineHeight: 1.2, fontWeight: 750, letterSpacing: '-0.035em' },
    h3: { fontSize: '1.85rem', lineHeight: 1.2, fontWeight: 750, letterSpacing: '-0.03em' },
    h4: { fontSize: '1.7rem', lineHeight: 1.25, fontWeight: 750, letterSpacing: '-0.03em' },
    h5: { fontSize: '1.25rem', lineHeight: 1.35, fontWeight: 700, letterSpacing: '-0.018em' },
    h6: { fontSize: '1.0625rem', lineHeight: 1.4, fontWeight: 700, letterSpacing: '-0.01em' },
    subtitle1: { fontSize: '0.9375rem', lineHeight: 1.5, fontWeight: 600 },
    subtitle2: { fontSize: '0.875rem', lineHeight: 1.5, fontWeight: 600 },
    body1: { fontSize: '0.9375rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    caption: { fontSize: '0.75rem', lineHeight: 1.45 },
    button: { fontSize: '0.875rem', lineHeight: 1.4, fontWeight: 650, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: { styleOverrides: { body: { margin: 0, WebkitFontSmoothing: 'antialiased' } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: 'none', fontWeight: 650, borderRadius: 8, minHeight: 38 }, contained: { boxShadow: 'none' } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { borderColor: '#E1E8E5' } } },
    MuiCard: { styleOverrides: { root: { border: '1px solid #E1E8E5', boxShadow: 'none', borderRadius: 12 } } },
    MuiTextField: { defaultProps: { size: 'small', variant: 'outlined' } },
    MuiTableCell: { styleOverrides: { head: { fontSize: '0.72rem', fontWeight: 700, lineHeight: 1.4, color: '#617174', background: '#F8FAF9', textTransform: 'uppercase', letterSpacing: '0.065em' }, root: { borderBottom: '1px solid #E9EEEC', paddingTop: 14, paddingBottom: 14, fontSize: '0.875rem', lineHeight: 1.5 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 650, fontSize: '0.72rem' } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 10, lineHeight: 1.55 } } },
    MuiDialogTitle: { styleOverrides: { root: { fontSize: '1.125rem', lineHeight: 1.4, fontWeight: 700 } } },
  },
});
