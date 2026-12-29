export const routes = ['Home','Projects','Skills','Education','Experience','About','Contact'];
const single = typeof document !== 'undefined' && document.documentElement.hasAttribute('data-preview');
export function address(page: string, project = '') {
  const path = page === 'home' ? '/' : '/'+page+'/';
  return (single ? '#' : '') + path + (project ? '?project='+encodeURIComponent(project) : '');
}
export function locationInfo() {
  const url = typeof window === 'undefined' ? new URL('https://example.org/') :
    single ? new URL(window.location.hash.slice(1)||'/', 'https://preview.local/') : new URL(window.location.href);
  const page = routes.find(r=>url.pathname.split('/')[1]===r.toLowerCase()) || 'Home';
  return {page:page.toLowerCase(), project:url.searchParams.get('project') || ''};
}
