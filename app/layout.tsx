import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'APPY - Mobile App Development Agency | Turn Ideas Into Digital Products',
  description:
    'We turn ideas into digital products. Professional mobile app development for iOS and Android. Portfolio of successful apps including MapView, CineVerse, FitFlow, and more.',
  keywords: [
    'mobile app development',
    'iOS development',
    'Android development',
    'React Native',
    'app development agency',
    'custom mobile apps',
    'APPY',
  ],
  openGraph: {
    title: 'APPY - Mobile App Development Agency',
    description: 'We turn ideas into digital products. Professional mobile app development.',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'APPY',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ru' suppressHydrationWarning>
      <body className='antialiased font-sans'>{children}</body>
    </html>
  );
}
