import type { Metadata, Viewport } from 'next';
import { Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#060613',
};

export const metadata: Metadata = {
  title: {
    default: 'Órbita',
    template: '%s | Órbita',
  },
  description: 'Receba pagamentos de fora da Órbita, em várias moedas, com saldo em dólar.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang='pt-BR' className={`${spaceGrotesk.variable} h-full antialiased`}>
      <body className='flex min-h-full flex-col'>
        <main className='mx-auto flex min-h-dvh w-full max-w-[390px] flex-col'>
          {children}
        </main>
      </body>
    </html>
  );
}
