import type { Metadata } from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import Header from '@/components/Header';
import { Toaster } from "@/components/ui/toaster"

export const metadata: Metadata = {
  metadataBase: new URL('https://medcertgen.visibleclinic.com'),
  title: "MedCertGen: Medical Certificate Generator (Demo)",
  description: "Demo tool for doctors to generate medical certificates with a unique ID and QR code verification page. Not a medical device and gives no diagnosis.",
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: "MedCertGen",
    title: "MedCertGen: Medical Certificate Generator (Demo)",
    description: "Demo tool for doctors to generate medical certificates with a unique ID and QR code verification page. Not a medical device and gives no diagnosis.",
    url: 'https://medcertgen.visibleclinic.com/',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: "MedCertGen medical certificate generator form" }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "MedCertGen: Medical Certificate Generator (Demo)",
    description: "Demo tool for doctors to generate medical certificates with a unique ID and QR code verification page. Not a medical device and gives no diagnosis.",
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/medcert-icon.svg',
    shortcut: '/favicon.ico',
    apple: '/medcert-icon.svg',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "MedCertGen",
  "url": "https://medcertgen.visibleclinic.com/",
  "description": "Demo tool for doctors to generate medical certificates with a unique ID and QR code verification page. Not a medical device and gives no diagnosis.",
  "applicationCategory": "HealthApplication",
  "operatingSystem": "Any",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Visible Clinic",
    "url": "https://visibleclinic.com"
  },
  "image": "https://medcertgen.visibleclinic.com/og-image.png"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Literata:opsz,wght@6..72,400;700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn('min-h-screen bg-background font-body antialiased')}>
        <div className="relative flex min-h-screen flex-col print:hidden">
          <Header />
          <div className="flex-1">{children}</div>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
