import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'RNative.com - Mobile App Development Agency | Turn Ideas Into Digital Products',
  description:
    'RNative.com turns ideas into digital products. Professional mobile app development for iOS and Android. Portfolio of successful apps including MapView, CineVerse, FitFlow, and more.',
  keywords: [
    'mobile app development',
    'iOS development',
    'Android development',
    'React Native',
    'app development agency',
    'custom mobile apps',
    'RNative.com',
    'RNative',
  ],
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  openGraph: {
    title: 'RNative.com - Mobile App Development Agency',
    description: 'RNative.com turns ideas into digital products. Professional mobile app development.',
    type: 'website',
    locale: 'ru_RU',
    siteName: 'RNative.com',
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
