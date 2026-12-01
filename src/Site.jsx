import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Instagram,
  Menu,
  Mountain,
  Trophy,
  X
} from 'lucide-react';
import './site.css';

const img = '/assets/images/';

function getInstagramHandle(url) {
  if (!url) return '@atletarenatocirino';
  const match = url.match(/instagram\.com\/([^/?#]+)/i);
  return match ? `@${match[1]}` : '@atletarenatocirino';
}

function Lightbox({ items, activeIndex, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;
    closeBtnRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onNavigate(-1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onNavigate(1);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, onClose, onNavigate]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const item = items[activeIndex];

  return (
    <div
      className="s-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização de foto: ${item.caption}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="s-lightbox-top">
        <span className="s-mono s-lightbox-counter">
          {activeIndex + 1} / {items.length}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          className="s-lightbox-btn"
          onClick={onClose}
          aria-label="Fechar visualização"
        >
          <X size={22} />
        </button>
      </div>

      <div className="s-lightbox-stage">
        <button
          type="button"
          className="s-lightbox-btn s-lightbox-nav"
          onClick={() => onNavigate(-1)}
          aria-label="Foto anterior"
        >
          <ChevronLeft size={24} />
        </button>

        <figure className="s-lightbox-figure">
          <img src={item.image_url} alt={item.caption} />
          <figcaption>{item.caption}</figcaption>
        </figure>

        <button
          type="button"
          className="s-lightbox-btn s-lightbox-nav"
          onClick={() => onNavigate(1)}
          aria-label="Próxima foto"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
}

export default function Site({ profile, results, photos, partners }) {
  const [year, setYear] = useState('todos');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [revealReady, setRevealReady] = useState(false);

  const rootRef = useRef(null);
  const galleryTriggerRefs = useRef([]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 16);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKeyDown(e) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return undefined;

    setRevealReady(true);
    const targets = root.querySelectorAll('.s-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [photos, partners, results]);

  const years = useMemo(
    () => ['todos', ...Array.from(new Set(results.map((x) => String(x.year)))).sort((a, b) => Number(b) - Number(a))],
    [results]
  );

  const filteredResults = useMemo(
    () => results.filter((r) => year === 'todos' || String(r.year) === year),
    [results, year]
  );

  const stats = useMemo(() => {
    let wins = 0;
    let podiums = 0;
    results.forEach((r) => {
      const pos = parseInt(String(r.position), 10);
      if (pos === 1) wins += 1;
      if (pos >= 1 && pos <= 3) podiums += 1;
    });
    return { total: results.length, wins, podiums };
  }, [results]);

  const rioWins = useMemo(() => results
    .filter((r) => r.event === 'Rio do Rastro Marathon' && parseInt(String(r.position), 10) === 1)
    .sort((a, b) => Number(a.year) - Number(b.year)), [results]);
  const highlightCards = useMemo(() => results
    .filter((r) => r.event !== 'Rio do Rastro Marathon')
    .slice(0, 4), [results]);

  function openLightbox(index) {
    setLightboxIndex(index);
  }

  function closeLightbox() {
    const returnIndex = lightboxIndex;
    setLightboxIndex(null);
    if (returnIndex !== null) {
      requestAnimationFrame(() => {
        galleryTriggerRefs.current[returnIndex]?.focus();
      });
    }
  }

  function navigateLightbox(delta) {
    setLightboxIndex((prev) => {
      if (prev === null || !photos.length) return null;
      return (prev + delta + photos.length) % photos.length;
    });
  }

  const instagramHandle = getInstagramHandle(profile.instagram);
  const currentYear = new Date().getFullYear();

  return (
    <div ref={rootRef} className={`s-root${revealReady ? ' js-reveal' : ''}`}>
      <a className="s-skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      <header className={`s-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="s-shell s-header-inner">
          <a className="s-brand" href="#inicio">
            <b>
              RC<span>.</span>
            </b>
            <small>
              RENATO CIRINO
              <br />
              MARATONISTA
            </small>
          </a>

          <button
            type="button"
            className="s-menu-toggle"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="s-mobile-nav"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          <nav id="s-mobile-nav" className={`s-nav${menuOpen ? ' is-open' : ''}`} aria-label="Principal">
            <a onClick={() => setMenuOpen(false)} href="#sobre">
              O atleta
            </a>
            <a onClick={() => setMenuOpen(false)} href="#conquistas">
              Conquistas
            </a>
            <a onClick={() => setMenuOpen(false)} href="#resultados">
              Resultados
            </a>
            <a onClick={() => setMenuOpen(false)} href="#galeria">
              Galeria
            </a>
            <a className="s-nav-cta" href="#parcerias" onClick={() => setMenuOpen(false)}>
              Seja parceiro <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section id="inicio" className="s-hero">
          <div className="s-hero-grid">
            <div className="s-hero-copy s-topo">
              <div className="s-hero-copy-inner">
                <p className="s-mono s-kicker">
                  <span className="s-dot" aria-hidden="true" />
                  {profile.eyebrow}
                </p>
                <h1 className="s-h1">
                  RENATO
                  <br />
                  <em>CIRINO</em>
                  <span className="s-period">.</span>
                </h1>
                <p className="s-hero-credential">{rioWins.length ? `${rioWins.length}× campeão da Rio do Rastro Marathon` : 'Maratonista de Itapema / SC'}</p>
                <p className="s-hero-intro">{profile.headline}</p>
                <div className="s-hero-actions">
                  <a className="s-btn s-btn-lime" href="#resultados">
                    Ver resultados <ArrowUpRight size={17} />
                  </a>
                  <a className="s-btn s-btn-ghost" href="#parcerias">
                    Seja parceiro
                  </a>
                </div>
                <a className="s-hero-ig" href={profile.instagram} target="_blank" rel="noreferrer">
                  <Instagram size={16} /> Acompanhe no Instagram ({instagramHandle})
                </a>
              </div>
            </div>

            <div className="s-hero-media">
              <img
                src={profile.hero_image || `${img}renato-correndo-roda-gigante.jpg`}
                alt="Renato Cirino correndo em prova"
              />
              <div className="s-hero-media-grad" aria-hidden="true" />
              <div className="s-bib-badge">
                <span className="s-mono">{rioWins.length ? `${rioWins.length}× CAMPEÃO RIO DO RASTRO` : 'CORRIDA DE RUA · ITAPEMA / SC'}</span>
              </div>
            </div>
          </div>

          <div className="s-metrics-bar">
            <div className="s-shell s-metrics-grid">
              <div className="s-metric">
                <strong className="s-metric-val">{stats.total}</strong>
                <div><span className="s-metric-title">Resultados cadastrados</span><span className="s-mono s-metric-sub">PROVAS REGISTRADAS NO SITE</span></div>
              </div>
              <div className="s-metric">
                <strong className="s-metric-val">{stats.wins}</strong>
                <div><span className="s-metric-title">Vitórias registradas</span><span className="s-mono s-metric-sub">ENTRE OS RESULTADOS CADASTRADOS</span></div>
              </div>
              <div className="s-metric">
                <strong className="s-metric-val">{stats.podiums}</strong>
                <div><span className="s-metric-title">Pódios registrados</span><span className="s-mono s-metric-sub">ENTRE OS RESULTADOS CADASTRADOS</span></div>
              </div>
            </div>
          </div>
        </section>

        <div className="s-marquee" aria-label="Especialidades">
          <div className="s-marquee-track">
            <div className="s-marquee-group">
              <span>CORRIDA DE RUA</span>
              <i aria-hidden="true">✳</i>
              <span>MARATONA</span>
              <i aria-hidden="true">✳</i>
              <span>DA ESTRADA À SERRA</span>
              <i aria-hidden="true">✳</i>
              <span>ITAPEMA / SC</span>
              <i aria-hidden="true">✳</i>
            </div>
            <div className="s-marquee-group s-marquee-dup" aria-hidden="true">
              <span>CORRIDA DE RUA</span>
              <i>✳</i>
              <span>MARATONA</span>
              <i>✳</i>
              <span>DA ESTRADA À SERRA</span>
              <i>✳</i>
              <span>ITAPEMA / SC</span>
              <i>✳</i>
            </div>
          </div>
        </div>

        <section id="sobre" className="s-section s-paper">
          <div className="s-shell s-about-grid">
            <div className="s-about-copy s-reveal">
              <p className="s-mono s-kicker-dark">SOBRE O ATLETA</p>
              <h2 className="s-h2 s-h2-dark">
                Asfalto,
                <br />
                serra e <em>constância.</em>
              </h2>
              <p className="s-lead">{profile.intro}</p>
              <p className="s-body-dark">
                Da dedicação diária às linhas de chegada, cada prova é parte de uma trajetória construída com constância.
              </p>

              <ul className="s-pillars">
                <li>
                  <span className="s-mono s-pillar-num">01</span>
                  <div>
                    <strong>Ruas</strong>
                    <span>provas de 10 km, 15 km e 21 km</span>
                  </div>
                </li>
                <li>
                  <span className="s-mono s-pillar-num">02</span>
                  <div>
                    <strong>Maratona</strong>
                    <span>42 km no asfalto e na serra</span>
                  </div>
                </li>
                <li>
                  <span className="s-mono s-pillar-num">03</span>
                  <div>
                    <strong>Santa Catarina</strong>
                    <span>Itapema, Blumenau, Navegantes, Pomerode, Serra do Rio do Rastro</span>
                  </div>
                </li>
              </ul>
            </div>

            <figure className="s-about-figure s-reveal">
              <div className="s-about-frame">
                <img src={`${img}renato-correndo-perfil.jpg`} alt="Renato Cirino em prova de corrida de rua" />
              </div>
              <figcaption className="s-mono">REGISTRO DE PROVA</figcaption>
            </figure>
          </div>
        </section>

        <section id="conquistas" className="s-section s-night">
          <div className="s-shell">
            <div className="s-section-head s-reveal">
              <div>
                <p className="s-mono s-kicker">CONQUISTAS</p>
                <h2 className="s-h2 s-h2-light">
                  Pódios que <em>falam alto.</em>
                </h2>
              </div>
              <p className="s-head-note-light">
                Resultados que marcam a trajetória nas ruas e na subida da serra.
              </p>
            </div>

            <div className="s-highlights-grid">
              {rioWins.length > 0 && <article className="s-highlight-featured s-topo s-reveal">
                <svg
                  className="s-mountain-svg"
                  viewBox="0 0 420 200"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 175 L65 130 L118 148 L195 62 L255 110 L325 38 L420 120"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M40 185 C110 155, 130 130, 195 118 C250 108, 285 88, 345 64"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                  />
                </svg>

                <div className="s-featured-top">
                  <span className="s-mono s-featured-sub">VITÓRIAS · RIO DO RASTRO</span>
                  <strong className="s-featured-badge">{rioWins.length}×</strong>
                </div>

                <div className="s-featured-bottom">
                  <h3>Rio do Rastro Marathon</h3>
                  <div className="s-featured-times">
                    {rioWins.map((item) => (
                      <div key={item.id} className="s-featured-time-row">
                        <span className="s-mono">{item.year}</span>
                        <strong className="s-num">{item.time}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </article>}

              <div className="s-highlights-cards">
                {highlightCards.map((card) => (
                  <article key={card.id} className="s-highlight-card s-reveal">
                    <span className="s-mono s-card-meta">{card.distance} · {card.year}</span>
                    <strong className="s-card-pos">{card.position}</strong>
                    <h3>{card.event}</h3>
                    <div className="s-card-foot">
                      <span className="s-mono s-card-label">TEMPO EM PROVA</span>
                      <strong className="s-num s-card-time">{card.time}</strong>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="resultados" className="s-section s-paper">
          <div className="s-shell">
            <div className="s-section-head s-reveal">
              <div>
                <p className="s-mono s-kicker-dark">RESULTADOS</p>
                <h2 className="s-h2 s-h2-dark">
                  Cada chegada, <em>registrada.</em>
                </h2>
              </div>

              <div className="s-summary-grid" aria-label="Resumo dos resultados">
                <div className="s-summary-item">
                  <strong className="s-num">{stats.total}</strong>
                  <span className="s-mono">Provas</span>
                </div>
                <div className="s-summary-item">
                  <strong className="s-num">{stats.wins}</strong>
                  <span className="s-mono">Vitórias</span>
                </div>
                <div className="s-summary-item">
                  <strong className="s-num">{stats.podiums}</strong>
                  <span className="s-mono">Pódios</span>
                </div>
              </div>
            </div>

            <div className="s-results-toolbar s-reveal">
              <div className="s-filter-pills" role="group" aria-label="Filtrar por ano">
                {years.map((y) => (
                  <button
                    key={y}
                    type="button"
                    className={`s-pill${year === y ? ' is-active' : ''}`}
                    aria-pressed={year === y}
                    onClick={() => setYear(y)}
                  >
                    {y === 'todos' ? 'Todos' : y}
                  </button>
                ))}
              </div>
              <p className="s-results-note">
                Tempos referentes a cada prova, não necessariamente recordes pessoais.
              </p>
            </div>

            <div className="s-result-list s-reveal">
              {filteredResults.map((r) => {
                const posNum = parseInt(String(r.position), 10);
                const placeClass =
                  posNum === 1 ? 'is-first' : posNum >= 2 && posNum <= 3 ? 'is-podium' : 'is-other';
                return (
                  <article className="s-result-row" key={r.id}>
                    <span className="s-mono s-result-year">{r.year}</span>
                    <div className="s-result-main">
                      <h3>{r.event}</h3>
                      <span className="s-mono s-distance-chip">{r.distance}</span>
                    </div>
                    <strong className="s-num s-result-time">{r.time}</strong>
                    <span className={`s-place ${placeClass}`}>{r.position}</span>
                  </article>
                );
              })}
            </div>

            <p className="s-mono s-result-count">
              {filteredResults.length} {filteredResults.length === 1 ? 'resultado' : 'resultados'}
            </p>
          </div>
        </section>

        <section id="galeria" className="s-section s-ink">
          <div className="s-shell">
            <div className="s-section-head s-reveal">
              <div>
                <p className="s-mono s-kicker">GALERIA</p>
                <h2 className="s-h2 s-h2-light">
                  Dentro e fora <em>do percurso.</em>
                </h2>
              </div>
              <p className="s-head-note-light">
                Corrida, conquistas e bastidores. Registros históricos de provas.
              </p>
            </div>

            <div className="s-masonry">
              {photos.map((p, index) => (
                <figure key={p.id} className="s-masonry-item s-reveal">
                  <button
                    ref={(el) => {
                      galleryTriggerRefs.current[index] = el;
                    }}
                    type="button"
                    className="s-photo-btn"
                    onClick={() => openLightbox(index)}
                    aria-label={`Ampliar foto: ${p.caption}`}
                  >
                    <div className="s-photo-wrap">
                      <img loading="lazy" decoding="async" src={p.image_url} alt={p.caption} />
                    </div>
                    <span className="s-mono s-photo-caption">{p.caption}</span>
                  </button>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="parcerias" className="s-section s-paper">
          <div className="s-shell">
            <div className="s-partners-grid">
              <div className="s-collage s-reveal">
                <figure className="s-collage-main">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`${img}renato-bastidores-gravacao.jpg`}
                    alt="Renato Cirino em bastidores de gravação com troféus ao fundo"
                  />
                  <figcaption className="s-mono">BASTIDORES DE GRAVAÇÃO</figcaption>
                </figure>
                <figure className="s-collage-sub">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={`${img}renato-correndo-ezequiel-gimbal.jpg`}
                    alt="Registro em movimento com câmera estabilizada durante corrida"
                  />
                </figure>
              </div>

              <div className="s-partners-copy s-reveal">
                <p className="s-mono s-kicker-dark">PARCERIAS</p>
                <h2 className="s-h2 s-h2-dark">
                  Sua marca <em>na linha de chegada.</em>
                </h2>

                <div className="s-value-list">
                  <article className="s-value-card">
                    <span className="s-value-icon" aria-hidden="true">
                      <Trophy size={20} />
                    </span>
                    <div>
                      <h3>Resultados em provas de Santa Catarina</h3>
                      <p>
                        Vitórias e pódios em provas como Rio do Rastro Marathon, Desafio Beto Carrero e Meia Maratona
                        Internacional de Navegantes.
                      </p>
                    </div>
                  </article>

                  <article className="s-value-card">
                    <span className="s-value-icon" aria-hidden="true">
                      <Mountain size={20} />
                    </span>
                    <div>
                      <h3>Do asfalto à serra</h3>
                      <p>
                        Presença em provas de 10 km a 42 km, incluindo a subida da Serra do Rio do Rastro.
                      </p>
                    </div>
                  </article>

                  <article className="s-value-card">
                    <span className="s-value-icon" aria-hidden="true">
                      <Camera size={20} />
                    </span>
                    <div>
                      <h3>Conteúdo de bastidores</h3>
                      <p>Provas e treinos registrados em foto e vídeo.</p>
                    </div>
                  </article>
                </div>

                <p className="s-partner-note">Formatos de parceria a combinar diretamente com Renato.</p>
                <a className="s-btn s-btn-dark" href={profile.instagram} target="_blank" rel="noreferrer">
                  Falar sobre parceria <ArrowRight size={17} />
                </a>
              </div>
            </div>

            {partners.length > 0 && (
              <div className="s-current-partners s-reveal">
                <p className="s-mono s-kicker-dark">QUEM CORRE JUNTO</p>
                <div className="s-partner-cards">
                  {partners.map((p) => (
                    <article key={p.id} className="s-partner-card">
                      <h3>{p.name}</h3>
                      {p.description && <p>{p.description}</p>}
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="s-cta-band">
          <div className="s-shell s-cta-inner s-reveal">
            <div>
              <h2 className="s-h2 s-cta-title">
                O próximo capítulo <em>pode ser juntos.</em>
              </h2>
              <p className="s-cta-sub">Para parcerias, convites e contato com Renato.</p>
            </div>
            <a className="s-btn s-btn-dark s-cta-btn" href={profile.instagram} target="_blank" rel="noreferrer">
              <Instagram size={18} /> Converse pelo Instagram <ArrowUpRight size={17} />
            </a>
          </div>
        </section>
      </main>

      <footer className="s-footer">
        <div className="s-shell s-footer-inner">
          <a className="s-brand" href="#inicio">
            <b>
              RC<span>.</span>
            </b>
            <small>
              RENATO CIRINO
              <br />
              MARATONISTA
            </small>
          </a>

          <span className="s-mono s-footer-loc">Itapema · Santa Catarina · Brasil</span>

          <nav className="s-footer-nav" aria-label="Rodapé">
            <a href="#sobre">O atleta</a>
            <a href="#conquistas">Conquistas</a>
            <a href="#resultados">Resultados</a>
            <a href="#galeria">Galeria</a>
            <a href="#parcerias">Parcerias</a>
          </nav>

          <a className="s-footer-ig" href={profile.instagram} target="_blank" rel="noreferrer">
            <Instagram size={15} /> {instagramHandle}
          </a>

          <span className="s-mono s-footer-copy">© {currentYear} Renato Cirino</span>

          <a className="s-mono s-footer-top" href="#inicio">
            Voltar ao topo
          </a>
        </div>
      </footer>

      <Lightbox
        items={photos}
        activeIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={navigateLightbox}
      />
    </div>
  );
}
