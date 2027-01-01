export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const hostname = url.hostname.toLowerCase();

  // Preserve the path and query string while consolidating both host and scheme.
  if (
    hostname === 'www.sibexport.ir' ||
    (hostname === 'sibexport.ir' && url.protocol !== 'https:')
  ) {
    url.hostname = 'sibexport.ir';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }

  // Leave Cloudflare Pages preview URLs and other hosts untouched.
  return next();
}
