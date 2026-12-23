import './globals.css';
import localFont from 'next/font/local';
import NextTopLoader from 'nextjs-toploader';
import { SITE_URL, SITE_DESCRIPTION, OG_IMAGE } from '@/lib/site';

// Self-host: tanpa fetch ke Google saat build, tanpa permintaan lintas-origin saat runtime.
// Montserrat (judul) dan Nunito (teks), keduanya variabel.
const montserrat = localFont({
  src: '../fonts/montserrat.woff2',
  weight: '600 900',
  variable: '--font-montserrat',
  display: 'swap',
});

const nunito = localFont({
  src: '../fonts/nunito.woff2',
  weight: '400 800',
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'WasteLink | Direktori Pengepul Limbah',
  description: SITE_DESCRIPTION,
  openGraph: {
    title: 'WasteLink | Direktori Pengepul Limbah',
    description: SITE_DESCRIPTION,
    siteName: 'WasteLink',
    locale: 'id_ID',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: ['/twitter-image'] },
};

export const viewport = { themeColor: '#ffffff' };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${montserrat.variable} ${nunito.variable}`}>
      <body>
        <NextTopLoader color="var(--color-accent)" height={3} shadow={false} showSpinner={false} />
        {children}
      </body>
    </html>
  );
}
