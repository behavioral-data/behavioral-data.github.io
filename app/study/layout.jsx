// /study/ is the PSE recruitment flyer. Its design is the "Web flyer (study page)" page in
// Figma, so it has its own layout and no lab shell. Links from here to lab pages are plain
// <a> tags: a full page load keeps the two stylesheets apart.
import { Figtree } from 'next/font/google';
import './study.css';

// The Figma design uses Allo Variable, a commercial typeface that the site cannot ship.
// Figtree is the closest free match. next/font copies it into the build, so the page makes
// no request to Google at runtime.
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' });

export default function StudyLayout({ children }) {
  return <div className={`study ${figtree.variable}`}>{children}</div>;
}
