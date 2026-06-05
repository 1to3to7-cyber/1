import type { Metadata } from 'next';
import { APP_NAME, APP_TAGLINE } from '@/lib/constants';
import './globals.css';
import ClientLayout from './client-layout';

export const metadata: Metadata = {
  metadataBase: new URL('https://bizimana-fils.vercel.app'),
  title: {
    default: `${APP_NAME} | African Innovation. Global Impact.`,
    template: `%s | ${APP_NAME}`,
  },
  description: APP_TAGLINE,
  keywords: ['BIZIMANA FILS', 'Rwanda', 'African Innovation', 'AI', 'Automobile Technology', 'Kigali'],
  authors: [{ name: 'BIZIMANA FILS' }],
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: APP_NAME,
    description: APP_TAGLINE,
    images: ['/logo.png'],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
