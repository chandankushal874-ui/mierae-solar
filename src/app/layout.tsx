import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',         // Prevent FOUT on slow connections
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Mierae Solar | AI Solar Consultant',
  description:
    'Talk to Surya, your AI solar advisor from Mierae Solar — discover government subsidies up to ₹78,000 and book a free home site visit today.',
  keywords: ['solar energy', 'PM Surya Ghar', 'solar subsidy', 'Mierae Solar', 'AI chatbot'],
  openGraph: {
    title: 'Mierae Solar | AI Solar Consultant',
    description: 'Discover how to cut your electricity bill to zero with government solar subsidies.',
    type: 'website',
  },
};

// Proper viewport with cross-platform flags
export const viewport: Viewport = {
  // Prevent iOS auto-zoom on input focus (inputs must be 16px+ font)
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,          // Prevents pinch-to-zoom on forms (intentional disable for this chat app)
  userScalable: false,
  viewportFit: 'cover',     // Enable safe-area-inset on notched phones
  themeColor: '#0f1117',    // Chrome/Android colour
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/*
        suppressHydrationWarning silences React's class-mismatch warning
        when the OS-level dark/light class is toggled by extensions.
      */}
      <body className={`${inter.variable} font-sans antialiased`} style={{ fontFamily: 'var(--font-inter), Inter, system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
