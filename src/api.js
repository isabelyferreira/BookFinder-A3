const API_BASE = 'https://openlibrary.org/search.json';

export async function searchBooks(term, page = 1, signal) {
  const params = new URLSearchParams({
    q: term,
    page: String(page),
    limit: '12',
    fields: 'key,title,author_name,first_publish_year,cover_i,edition_count,subject,isbn'
  });
  const response = await fetch(`${API_BASE}?${params.toString()}`, { signal });
  if (!response.ok) throw new Error(`Falha ao consultar o catálogo (HTTP ${response.status}).`);
  const data = await response.json();
  return {
    books: Array.isArray(data.docs) ? data.docs : [],
    total: Number(data.numFound ?? data.num_found ?? 0)
  };
}

export async function getWorkDetails(key, signal) {
  if (!key || !key.startsWith('/works/')) throw new Error('Identificador de livro inválido.');
  const response = await fetch(`https://openlibrary.org${key}.json`, { signal });
  if (!response.ok) throw new Error(`Não foi possível carregar os detalhes (HTTP ${response.status}).`);
  return response.json();
}

export function getCoverUrl(coverId, size = 'M') {
  return coverId ? `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg` : null;
}

export function getBookUrl(key) {
  return key ? `https://openlibrary.org${key}` : 'https://openlibrary.org';
}
