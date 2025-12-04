import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/components/AuthProvider';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Tax Justice Network - Fighting for Global Tax Justice',
  description: 'The Tax Justice Network believes our tax and financial systems are our most powerful tools for creating a just society. We work to repair injustices by inspiring and equipping people and governments to reprogramme their tax and financial systems.',
  keywords: 'tax justice, financial secrecy, corporate tax, tax havens, inequality, global tax',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
