import type { Metadata } from 'next';
import { ReactQueryProvider } from '@/providers/react-query-provider';
import './globals.css';

export const metadata: Metadata = {
  title: 'RBAC Admin',
  description: 'RBAC boilerplate using Next.js, NestJS, TypeORM, and PostgreSQL',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <ReactQueryProvider>{children}</ReactQueryProvider>
      </body>
    </html>
  );
}