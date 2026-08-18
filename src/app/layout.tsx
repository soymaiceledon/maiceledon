import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MAICELEDON | IA + Marketing + Sistemas',
  description: 'Te ayudo a usar inteligencia artificial, marketing y automatización para construir una presencia digital que atraiga clientes y te permita crecer con claridad.',
  keywords: ['IA', 'marketing', 'automatización', 'sistemas', 'crecimiento digital'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
