import Link from 'next/link';
import LabShell from '@/components/lab-shell';
import PageHeading from '@/components/page-heading';

export const metadata = {
  title: 'Page Not Found · Behavioral Data Science',
  icons: { icon: '/images/favicon.ico' },
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <LabShell>
          <PageHeading title="Page Not Found">
            Sorry, but the page you were trying to view does not exist.
          </PageHeading>
          <Link className="text-link" href="/">
            Home
          </Link>
        </LabShell>
      </body>
    </html>
  );
}
