import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Battle Arena - BGMI & Free Fire Tournaments',
  description: 'Join the ultimate esports battleground for BGMI and Free Fire. Compete in tournaments, build your team, and rise to glory.',
  keywords: 'BGMI, Free Fire, esports, tournaments, gaming, battle arena',
  openGraph: {
    title: 'Battle Arena - BGMI & Free Fire Tournaments',
    description: 'Join the ultimate esports battleground for BGMI and Free Fire.',
    type: 'website',
    locale: 'en_IN',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg-primary text-text-primary">
        <Navbar />
        <main className="pt-[70px] min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
