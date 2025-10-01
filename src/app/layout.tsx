import type { Metadata } from 'next';
import {  Bricolage_Grotesque , Oswald } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import Background from '@/components/layout/background';
import AppMain from '@/components/layout/AppMain';



const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-bricolage-grotesque',
  subsets: ['latin'],
});

const Oswalad = Oswald({
  variable : '--font-oswald',
  subsets:['latin'],
  weight : ['200' , '300' ,'500' , '700']
})

export const metadata: Metadata = {
  title: 'Shabeeb CS',
  description: 'A fresh Next.js application',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bricolageGrotesque.variable} ${Oswalad.variable} antialiased`}
      >
        <Background />
        <Header />
        <AppMain>{children}</AppMain>
      </body>
    </html>
  );
}
