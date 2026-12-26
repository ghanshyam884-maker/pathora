const STOP_WORDS = new Set([
  'about', 'after', 'again', 'are', 'can', 'could', 'does', 'from', 'have',
  'into', 'what', 'when', 'where', 'which', 'who', 'why', 'with', 'would'
]);

function getQueryTerms(question) {
  return [...new Set((question.toLowerCase().match(/[a-z0-9]{3,}/g) || [])
    .filter(term => !STOP_WORDS.has(term)))];
}

function scorePage(text, terms) {
  const lowerText = text.toLowerCase();
  return terms.reduce((score, term) => {
    let count = 0;
    let position = 0;
    while ((position = lowerText.indexOf(term, position)) !== -1 && count < 4) {
      count += 1;
      position += term.length;
    }
    return score + count;
  }, 0);
}

function excerptPage(text, terms, limit) {
  if (text.length <= limit) return text;

  const lowerText = text.toLowerCase();
  const positions = terms
    .map(term => lowerText.indexOf(term))
    .filter(position => position >= 0);
  const firstMatch = positions.length ? Math.min(...positions) : 0;
  let start = Math.max(0, firstMatch - Math.floor(limit * 0.3));
  if (start > 0) {
    const wordBoundary = text.indexOf(' ', start);
    if (wordBoundary !== -1 && wordBoundary < start + 80) start = wordBoundary + 1;
  }

  let end = Math.min(text.length, start + limit);
  if (end < text.length) {
    const wordBoundary = text.lastIndexOf(' ', end);
    if (wordBoundary > start + limit * 0.8) end = wordBoundary;
  }
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`;
}

export function buildPdfContext(pages, question, maxChars = 10000) {
  const terms = getQueryTerms(question);
  const rankedPages = pages
    .map((text, index) => ({ text, index, score: scorePage(text, terms) }))
    .filter(page => page.text.trim())
    .sort((a, b) => b.score - a.score || a.index - b.index);
  const sections = [];
  let remaining = maxChars;

  for (const page of rankedPages) {
    const header = `[Page ${page.index + 1}] `;
    const excerptLimit = remaining - header.length;
    if (excerptLimit <= 0) break;

    const excerpt = excerptPage(page.text, terms, Math.max(0, excerptLimit - 2));
    sections.push(`${header}${excerpt}`);
    remaining -= header.length + excerpt.length + 1;
    if (remaining < 128) break;
  }

  return sections.length ? sections.join('\n') : 'No readable text was found in the document.';
}
