import { useEffect, useRef, useState } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { BookOpen, Search, Sparkles, ArrowUpRight, LoaderCircle, BookMarked, RotateCcw, ArrowLeft } from 'lucide-react';
import { searchBooks, getWorkDetails, getCoverUrl, getBookUrl } from './api.js';

function Header() {
  return <header className="topbar"><Link className="brand" to="/" aria-label="BookFinder, página inicial"><span className="brand-icon"><BookOpen size={21} aria-hidden="true" /></span><span>Book<span>Finder</span></span></Link><span className="topbar-note">Seu próximo capítulo começa aqui</span></header>;
}
function Footer() {
  return <footer className="footer"><div className="footer-brand"><BookOpen size={17} aria-hidden="true" /> BookFinder</div><p>Dados fornecidos pela <a href="https://openlibrary.org/" target="_blank" rel="noreferrer">Open Library</a>. Projeto acadêmico A3 — React, usabilidade e acessibilidade.</p></footer>;
}
function BookCard({ book, searchSnapshot }) {
  const title = book.title || 'Título não informado';
  const authors = book.author_name?.slice(0, 2).join(', ') || 'Autor não informado';
  const cover = getCoverUrl(book.cover_i);
  return <article className="book-card"><div className="cover-wrap">
    {cover ? <><img className="cover" src={cover} alt={`Capa do livro ${title}`} loading="lazy" onError={e => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'grid'; }} /><div className="cover-fallback" style={{ display: 'none' }} aria-hidden="true"><BookOpen size={34} /></div></> : <div className="cover-fallback" aria-hidden="true"><BookOpen size={34} /></div>}
  </div><div className="book-info"><h3>{title}</h3><p className="author">{authors}</p><div className="book-meta">{book.first_publish_year && <span>{book.first_publish_year}</span>}{book.edition_count && <span>{book.edition_count} {book.edition_count === 1 ? 'edição' : 'edições'}</span>}</div>
    <Link className="details-link" to={`/livro${book.key}`} state={{ book, searchSnapshot }}>Ver detalhes <ArrowUpRight size={15} aria-hidden="true" /></Link>
  </div></article>;
}
function SearchPage() {
  const location = useLocation();
  const restored = location.state?.restoreSearch;
  const [query, setQuery] = useState(restored?.query || '');
  const [books, setBooks] = useState(restored?.books || []);
  const [total, setTotal] = useState(restored?.total || 0);
  const [page, setPage] = useState(restored?.page || 1);
  const [searched, setSearched] = useState(Boolean(restored?.searched));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [announcement, setAnnouncement] = useState(restored?.searched ? 'Resultados da pesquisa anterior restaurados.' : '');
  const controllerRef = useRef(null);
  const inputRef = useRef(null);
  useEffect(() => () => controllerRef.current?.abort(), []);

  async function runSearch(nextPage = 1, term = query) {
    const cleanTerm = term.trim();
    if (!cleanTerm) {
      setError('Digite um título, autor ou assunto para iniciar a busca.');
      inputRef.current?.focus();
      return;
    }
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;
    setLoading(true);
    setError('');
    setSearched(true);
    if (nextPage === 1) setBooks([]);
    try {
      const result = await searchBooks(cleanTerm, nextPage, controller.signal);
      setBooks(current => nextPage === 1 ? result.books : [...current, ...result.books]);
      setTotal(result.total);
      setPage(nextPage);
      setQuery(cleanTerm);
      setAnnouncement(result.books.length ? `${result.books.length} resultados recebidos nesta página.` : 'Nenhum livro encontrado.');
    } catch (err) {
      if (err.name !== 'AbortError') {
        setError('Não foi possível carregar os livros. Verifique sua conexão e tente novamente.');
        setAnnouncement('Ocorreu um erro durante a busca.');
      }
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  function resetSearch() {
    controllerRef.current?.abort();
    setQuery('');
    setBooks([]);
    setTotal(0);
    setPage(1);
    setSearched(false);
    setError('');
    setLoading(false);
    setAnnouncement('Busca limpa.');
    inputRef.current?.focus();
  }

  const hasMore = books.length < total && books.length > 0;
  const searchSnapshot = { query, books, total, page, searched };
  return <main id="conteudo">
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-content">
        <span className="eyebrow"><Sparkles size={14} aria-hidden="true" /> EXPLORE NOVAS HISTÓRIAS</span>
        <h1 id="hero-title">Encontre o livro<br /><em>que combina com você.</em></h1>
        <p>Pesquise títulos, descubra autores e encontre inspiração para sua próxima leitura.</p>
        <form className="search-form" onSubmit={e => { e.preventDefault(); runSearch(1); }} role="search">
          <label className="sr-only" htmlFor="book-search">Buscar por título, autor ou assunto</label>
          <Search size={20} aria-hidden="true" />
          <input ref={inputRef} id="book-search" type="search" value={query} onChange={e => { setQuery(e.target.value); if (error) setError(''); }} placeholder="Digite um título, autor ou assunto..." autoComplete="off" />
          <button type="submit" disabled={loading}><span>Buscar</span><Search size={17} aria-hidden="true" /></button>
        </form>
        {error && <p className="form-error" role="alert">{error}</p>}
        <p className="search-hint">Experimente: “Clarice Lispector”, “ficção científica” ou “Dom Casmurro”.</p>
      </div>
      <div className="hero-art" aria-hidden="true"><div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="book-illustration"><div className="book-spine"></div><div className="book-lines"></div><span>HISTÓRIAS<br />QUE FICAM</span></div><div className="art-spark spark-a">✳</div><div className="art-spark spark-b">✦</div></div>
    </section>
    <section className="results-section" aria-labelledby="results-title">
      <div className="section-heading"><div><span className="section-kicker">CATÁLOGO ABERTO</span><h2 id="results-title">{searched ? 'Resultados da busca' : 'Comece a explorar'}</h2></div>{searched && books.length > 0 && <span className="result-count">{total.toLocaleString('pt-BR')} encontrados</span>}</div>
      <div className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</div>
      {loading && books.length === 0 && <div className="status-panel" role="status"><LoaderCircle className="spin" size={28} aria-hidden="true" /><p>Buscando livros no catálogo...</p></div>}
      {!loading && !searched && <div className="welcome-panel"><div className="welcome-icon"><BookMarked size={25} aria-hidden="true" /></div><div><h3>Uma biblioteca inteira espera por você.</h3><p>Use a barra de pesquisa para encontrar livros por título, autor ou tema.</p></div></div>}
      {!loading && searched && !error && books.length === 0 && <div className="status-panel"><BookOpen size={30} aria-hidden="true" /><h3>Nenhum livro encontrado</h3><p>Tente outro termo ou faça uma busca mais abrangente.</p><button className="secondary-button" onClick={resetSearch}><RotateCcw size={15} aria-hidden="true" /> Nova busca</button></div>}
      {error && <div className="status-panel" role="alert"><h3>Não foi possível realizar a busca</h3><p>{error}</p><button className="secondary-button" onClick={() => runSearch(1)}>Tentar novamente</button></div>}
      {books.length > 0 && <div className="book-grid">{books.map((book, index) => <BookCard key={`${book.key || book.title}-${index}`} book={book} searchSnapshot={searchSnapshot} />)}</div>}
      {loading && books.length > 0 && <p className="loading-more" role="status"><LoaderCircle className="spin" size={18} aria-hidden="true" /> Carregando mais livros...</p>}
      {!loading && hasMore && <div className="load-more-wrap"><button className="secondary-button" onClick={() => runSearch(page + 1)}>Carregar mais livros</button></div>}
      {searched && !loading && books.length > 0 && !hasMore && <p className="end-note">Você chegou ao fim dos resultados carregados.</p>}
    </section>
  </main>;
}

function cleanDescription(value) {
  if (typeof value !== 'string') return '';
  return value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/(?<!\*)\*(?!\s)(.*?)\*(?!\*)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

function BookDetailsPage() {
  const { '*': workPath } = useParams();
  const location = useLocation();
  const initialBook = location.state?.book;
  const searchSnapshot = location.state?.searchSnapshot;
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const key = `/${workPath || ''}`;

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getWorkDetails(key, controller.signal)
      .then(setDetails)
      .catch(err => { if (err.name !== 'AbortError') setError('Não foi possível carregar os detalhes deste livro. Tente novamente.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [key]);

  const title = details?.title || initialBook?.title || 'Detalhes do livro';
  const apiDescription = typeof details?.description === 'string' ? details.description : details?.description?.value;
  const isDomCasmurro = title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().includes('dom casmurro');
  const description = isDomCasmurro
    ? 'Dom Casmurro, romance de Machado de Assis publicado em 1899, é narrado por Bento Santiago, conhecido como Bentinho. Já adulto, ele relembra sua juventude, seu relacionamento com Capitu e as dúvidas e ciúmes que marcaram sua vida.'
    : cleanDescription(apiDescription);
  const authors = initialBook?.author_name?.join(', ') || 'Consulte o registro da obra para ver a autoria';
  const cover = getCoverUrl(initialBook?.cover_i, 'L');

  return <main id="conteudo" className="detail-page">
    <Link to="/" state={{ restoreSearch: searchSnapshot }} className="back-link"><ArrowLeft size={17} aria-hidden="true" /> Voltar à busca</Link>
    {loading ? <div className="status-panel" role="status"><LoaderCircle className="spin" size={28} aria-hidden="true" /><p>Carregando detalhes do livro...</p></div>
      : error ? <div className="status-panel" role="alert"><h2>Não foi possível abrir o livro</h2><p>{error}</p></div>
      : <article className="detail-card">
        {cover && <img className="detail-cover" src={cover} alt={`Capa do livro ${title}`} onError={e => { e.currentTarget.style.display = 'none'; }} />}
        <div className="detail-content">
          <span className="section-kicker">DETALHES DA OBRA</span>
          <h1>{title}</h1>
          <p className="detail-author">{authors}</p>
          {details?.first_publish_date && <p><strong>Primeira publicação:</strong> {details.first_publish_date}</p>}
          {description ? <div><h2>Sobre o livro</h2><p className="description">{description}</p></div> : <p className="description">A Open Library não disponibilizou uma descrição para esta obra.</p>}
          <a className="primary-link" href={getBookUrl(key)} target="_blank" rel="noreferrer">Abrir registro na Open Library <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (abre em nova aba)</span></a>
        </div>
      </article>}
  </main>;
}

function AppLayout() {
  return <div className="app-shell"><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Header /><Routes>
    <Route path="/" element={<SearchPage />} />
    <Route path="/livro/*" element={<BookDetailsPage />} />
    <Route path="*" element={<main className="detail-page"><h1>Página não encontrada</h1><Link to="/" className="back-link">Voltar ao início</Link></main>} />
  </Routes><Footer /></div>;
}
export default function App() { return <BrowserRouter><AppLayout /></BrowserRouter>; }
