const normalizeSlug = (slug) => {
  if (!slug || typeof slug !== 'string') return slug;

  return slug.trim().replace(/\s+/g, '-');
};

module.exports = normalizeSlug;
