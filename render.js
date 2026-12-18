function linkFor(section) {
  return `https://github.com/Osmantic/ODS/blob/main/${section.file}?plain=1#L${section.line}`;
}

function cardHtml(section, queryWords = []) {
  // implementation assumed
}

function emptyHtml(query) {
  // implementation assumed
}

module.exports = { linkFor, cardHtml, emptyHtml };
