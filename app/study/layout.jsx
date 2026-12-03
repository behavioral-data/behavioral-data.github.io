// /study/ is the PSE recruitment flyer. It uses the CoralMind design system
// (@coralmind/brand) instead of the lab styles, so it has its own layout and no lab shell.
// Links from here to lab pages are plain <a> tags: a full page load keeps the two
// stylesheets apart.
import '@coralmind/brand/styles/index.css';
import './study.css';

export default function StudyLayout({ children }) {
  return children;
}
