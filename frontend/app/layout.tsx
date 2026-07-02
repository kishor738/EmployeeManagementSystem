import './globals.css';
import type { Metadata } from 'next';
import ReduxProvider from '../providers/ReduxProvider';

export const metadata: Metadata = {
  title: 'ELMS - Employee Leave Management System',
  description: 'Employee Leave Management System using Next.js, TypeScript, Tailwind CSS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
