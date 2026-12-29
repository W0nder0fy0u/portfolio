export const routes = ['Home','Projects','About','Contact'];
const single = typeof document !== 'undefined' && document.documentElement.hasAttribute('data-preview');
const parentPage:Record<string,string> = {experience:'projects',education:'about',skills:'about'};
export function jumpTo(page:string,section:string) {
  return single ? '#/'+page+'/?section='+section : '#'+section;
}
export function address(page:string,project='') {
  const parent=parentPage[page] || page;
  const path=parent==='home' ? '/' : '/'+parent+'/';
  const section=parent!==page ? (single?'?section=':'#')+page : '';
  return (single?'#':'')+path+(project?'?project='+encodeURIComponent(project):section);
}
export function locationInfo() {
  const url = typeof window === 'undefined' ? new URL('https://example.org/') :
    single ? new URL(window.location.hash.slice(1)||'/', 'https://preview.local/') : new URL(window.location.href);
  const slug=url.pathname.split('/')[1] || 'home';
  const legacy=Object.hasOwn(parentPage,slug);
  const page=legacy ? parentPage[slug] : routes.find(r=>r.toLowerCase()===slug)?.toLowerCase() || 'home';
  const section=legacy ? slug : single ? url.searchParams.get('section') || '' : url.hash.slice(1);
  return {page,project:url.searchParams.get('project')||'',section,legacy};
}
