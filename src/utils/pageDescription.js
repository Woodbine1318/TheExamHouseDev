const pageDescription = (preferred, fallbackTitle) => {
  const text = typeof preferred === 'string' ? preferred.trim() : '';
  if (text) return text;

  if (fallbackTitle) {
    return `${fallbackTitle}. Information from The Exam House, a private candidate GCSE and A level exam centre.`;
  }

  return '';
};

module.exports = pageDescription;
