// The site may be served from a sub-path (GitHub Pages: /portfolio-website/).
// Wrap every internal link in url() so it keeps working wherever the site lives.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  return path.startsWith('/') ? `${base}${path}` : path;
}
