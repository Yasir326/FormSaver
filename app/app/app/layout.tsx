import type { Metadata } from 'next';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import AppThemeProvider from '@/components/formsaver/AppThemeProvider';


export const metadata: Metadata = {
  title: 'FormSaver — Form monitoring and recovery',
  description: 'Track form health, keep visitors from losing progress and understand failed submissions.',
};

// Merge this layout with your existing Supabase root layout rather than replacing auth providers.
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <AppThemeProvider>{children}</AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
