function linkFor(section) {
  return `https://github.com/Osmantic/ODS/blob/main/${section.file}?plain=1#L${section.line}`;
}

function cardHtml(section, queryWords = []) {
  let title = section.heading || section.file;
  let text = section.text;
  for (const word of queryWords) {
    const regex = new RegExp(`(${word})`, 'gi');
    title = title.replace(regex, '<mark>$1</mark>');
    text = text.replace(regex, '<mark>$1</mark>');
  }
  return `
    <div class="card">
      <h3><a href="${linkFor(section)}" target="_blank">${title}</a></h3>
      <p class="file">${section.file}</p>
      <pre><code>${text}</code></pre>
    </div>
  `;
}

function emptyHtml(query) {
  return `
    <div class="empty">
      <p>No results found for "${query}"</p>
    </div>
  `;
}

module.exports = { linkFor, cardHtml, emptyHtml };
