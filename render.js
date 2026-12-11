function linkFor(item) {
  return `https://github.com/Osmantic/ODS/blob/main/${item.file}?plain=1#L${item.line}`;
}

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function highlightText(text, terms) {
  let escaped = escapeHtml(text);
  if (!terms || terms.length === 0) return escaped;
  // Sort terms by length descending to match longer phrases first
  const sortedTerms = [...terms].sort((a, b) => b.length - a.length);
  for (const term of sortedTerms) {
    if (!term.trim()) continue;
    const escapedTerm = escapeHtml(term);
    const regex = new RegExp(`(${escapedTerm.replace(/[-\/\\^$*+?.()[\]{}]/g, '\\$&')})`, 'gi');
    escaped = escaped.replace(regex, '<mark>$1</mark>');
  }
  return escaped;
}

function cardHtml(item, terms) {
  const highlightedText = highlightText(item.text, terms);
  const highlightedHeading = highlightText(item.heading, terms);
  const link = linkFor(item);
  
  let errorSourceHtml = '';
  if (item.kind === 'error') {
    errorSourceHtml = `<p class="error-source">Where this error comes from: <a href="${link}" target="_blank">${item.file} line ${item.line}</a></p>`;
  }

  return `
    <div class="card">
      <h3><a href="${link}" target="_blank">${highlightedHeading}</a></h3>
      <p>${highlightedText}</p>
      ${errorSourceHtml}
    </div>
  `;
}

function emptyHtml(query) {
  return `<p>No results found for "${escapeHtml(query)}"</p>`;
}

module.exports = {
  linkFor,
  escapeHtml,
  highlightText,
  cardHtml,
  emptyHtml
};
