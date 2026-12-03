import { site } from '@/lib/content';

// The root layout holds no styles. Lab pages get the lab shell and globals.css from
// app/(lab)/layout.jsx; /study/ gets the CoralMind brand styles from app/study/layout.jsx.
export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Behavioral Data Science · University of Washington',
    template: '%s · Behavioral Data Science',
  },
  description: site.description,
  icons: { icon: '/images/favicon.ico' },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
