const SITE_HOST = 'theexamhouse.co.uk';

const decodeSafe = (value) => {
  try {
    return decodeURIComponent(value);
  } catch (error) {
    return value;
  }
};

const toInternalPath = (pathname, search = '', hash = '') => {
  const path = pathname && pathname !== '' ? pathname : '/';
  return `${path}${search}${hash}`;
};

const extractSitePath = (value) => {
  const match = value.match(/https?:\/\/(?:www\.)?theexamhouse\.co\.uk(\/.*)?$/i);
  if (!match) return null;
  return match[1] || '/';
};

const resolveHref = (uri, siteDomain = SITE_HOST) => {
  if (!uri || typeof uri !== 'string') {
    return { href: uri, internal: false };
  }

  let raw = uri.trim();

  if (/^\(.*\)$/.test(raw)) {
    raw = raw.slice(1, -1).trim();
  }

  if (raw.startsWith('mailto:') || raw.startsWith('tel:') || raw.startsWith('#')) {
    return { href: raw, internal: false };
  }

  // Recover paths that were concatenated with a full site URL.
  if (!/^https?:\/\//i.test(raw)) {
    const embeddedPath = extractSitePath(raw);
    if (embeddedPath && /https?:\/\//i.test(raw)) {
      raw = embeddedPath;
    }
  }

  // Share-button leftovers stored as an encoded path, sometimes with a query suffix.
  if (/^%2f/i.test(raw)) {
    const decoded = decodeSafe(raw.split('&')[0]);
    if (decoded.startsWith('/')) {
      raw = decoded;
    }
  }

  // Bare domains pasted without a protocol, e.g. www.example.com/
  if (/^(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:[/:?#].*)?$/i.test(raw) && !raw.startsWith('/')) {
    raw = `https://${raw}`;
  }

  if (raw.startsWith('//')) {
    raw = `https:${raw}`;
  }

  if (/^https?:\/\//i.test(raw)) {
    try {
      const parsed = new URL(raw);
      const host = parsed.hostname.replace(/^www\./i, '');
      const expectedHost = siteDomain.replace(/^www\./i, '');

      if (host === expectedHost) {
        return {
          href: toInternalPath(parsed.pathname, parsed.search, parsed.hash),
          internal: true,
        };
      }

      return { href: parsed.toString(), internal: false };
    } catch (error) {
      return { href: raw, internal: false };
    }
  }

  if (raw.startsWith('/')) {
    return { href: raw, internal: true };
  }

  // Contentful links that omit the leading slash resolve relative to the current page.
  return { href: `/${raw.replace(/^\.\//, '')}`, internal: true };
};

module.exports = resolveHref;
