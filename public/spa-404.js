// GitHub Pages serves static files only — it has no server to route
// /work/:slug back to index.html. This is the standard spa-github-pages
// trick: encode the real path into a query string GH Pages CAN serve
// (404.html is always reachable), then index.html decodes it back into
// the URL via history.replaceState before React Router ever sees it.
// segmentCount is 0 because this is a custom domain at the root, not a
// /reponame/ project page.
(function () {
  var segmentCount = 0;
  var l = window.location;
  l.replace(
    l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
    l.pathname.split('/').slice(0, 1 + segmentCount).join('/') + '/?/' +
    l.pathname.slice(1).split('/').slice(segmentCount).join('/').replace(/&/g, '~and~') +
    (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
    l.hash
  );
})();
