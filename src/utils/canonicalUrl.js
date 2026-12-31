const buildCanonicalUrl = (siteUrl, pathname) => {
  const base = (siteUrl || '').replace(/\/$/, '');
  let path = pathname || '/';

  if (path === '*' || path === '/*') {
    path = '/';
  }

  [path] = path.split('?');
  [path] = path.split('#');

  if (!path.startsWith('/')) {
    path = `/${path}`;
  }

  if (path !== '/' && !path.endsWith('/')) {
    path = `${path}/`;
  }

  return `${base}${path}`;
};

module.exports = buildCanonicalUrl;
