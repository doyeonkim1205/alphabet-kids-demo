import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ABC Alphabet Play - Kids English Learning',
  description: 'Fun alphabet learning game with AI feedback for kids',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='ko'>
      <body className='antialiased'>
        {children}
      </body>
    </html>
  );
}
