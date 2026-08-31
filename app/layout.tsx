import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Exotic Values',
  description: 'The best value list for trading.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, backgroundColor: '#070a10', color: '#ffffff' }}>
        {children}
      </body>
    </html>
  );
}