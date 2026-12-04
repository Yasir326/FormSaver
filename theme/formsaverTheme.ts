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
  typography: {
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h4: { fontSize: '1.65rem', lineHeight: 1.3, fontWeight: 740, letterSpacing: '-0.035em' },
    h5: { fontSize: '1.23rem', lineHeight: 1.4, fontWeight: 720, letterSpacing: '-0.02em' },
    h6: { fontSize: '1rem', fontWeight: 700, letterSpacing: '-0.01em' },
    subtitle1: { fontWeight: 650 },
    body1: { fontSize: '0.9rem' },
    body2: { fontSize: '0.84rem', lineHeight: 1.55 },
    button: { fontSize: '0.85rem', fontWeight: 650, textTransform: 'none' },
  },
  components: {
    MuiCssBaseline: { styleOverrides: { body: { margin: 0, WebkitFontSmoothing: 'antialiased' } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { textTransform: 'none', fontWeight: 650, borderRadius: 8, minHeight: 38 }, contained: { boxShadow: 'none' } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { borderColor: '#E1E8E5' } } },
    MuiCard: { styleOverrides: { root: { border: '1px solid #E1E8E5', boxShadow: 'none', borderRadius: 12 } } },
    MuiTextField: { defaultProps: { size: 'small', variant: 'outlined' } },
    MuiTableCell: { styleOverrides: { head: { fontSize: '0.72rem', fontWeight: 700, color: '#617174', background: '#F8FAF9', textTransform: 'uppercase', letterSpacing: '0.065em' }, root: { borderBottom: '1px solid #E9EEEC', paddingTop: 15, paddingBottom: 15 } } },
    MuiChip: { styleOverrides: { root: { fontWeight: 650, fontSize: '0.72rem' } } },
    MuiAlert: { styleOverrides: { root: { borderRadius: 10 } } },
  },
});
