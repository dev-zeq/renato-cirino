import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, X, LogOut, Plus, Pencil, Trash2, Save, AlertCircle } from 'lucide-react';
import { supabase } from './supabase';
import { fallbackProfile, fallbackResults, fallbackGallery } from './data';
import Site from './Site';
import './style.css';

function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [results, setResults] = useState(fallbackResults);
  const [photos, setPhotos] = useState(fallbackGallery);
  const [partners, setPartners] = useState([]);
  const [session, setSession] = useState(null);
  const [allowed, setAllowed] = useState(false);
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const admin = location.pathname.startsWith('/admin');

  async function refresh() {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const [p, r, g, s] = await Promise.all([
      supabase.from('site_profile').select('*').eq('id', 1).maybeSingle(),
      supabase.from('race_results').select('*').eq('published', true).order('year', { ascending: false }),
      supabase.from('gallery_items').select('*').eq('published', true).order('sort_order'),
      supabase.from('partners').select('*').eq('published', true).order('sort_order')
    ]);
    if (p.data) setProfile(p.data);
    if (r.data) setResults(r.data);
    if (g.data) setPhotos(g.data);
    if (s.data) setPartners(s.data);
    setLoading(false);
  }

  useEffect(() => {
    refresh();
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => data.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setAllowed(false);
      return;
    }
    supabase
      .from('site_admins')
      .select('user_id')
      .eq('user_id', session.user.id)
      .maybeSingle()
      .then(({ data, error }) => {
        setAllowed(!!data && !error);
        if (error) setNotice('Não foi possível verificar seu acesso.');
      });
  }, [session]);

  if (admin) {
    return <Admin {...{ session, allowed, notice, setNotice, refresh, profile, results, photos, partners, loading }} />;
  }

  return <Site {...{ profile, results, photos, partners }} />;
}

function Admin({ session, allowed, notice, setNotice, refresh, profile, results, photos, partners, loading }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [section, setSection] = useState('visao');
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState({});

  const specs = {
    resultados: {
      table: 'race_results',
      title: 'Resultados',
      fields: [
        ['event', 'Prova', 'text'],
        ['year', 'Ano', 'number'],
        ['distance', 'Distância', 'text'],
        ['time', 'Tempo', 'text'],
        ['position', 'Colocação', 'text']
      ],
      defaults: { year: new Date().getFullYear(), published: false }
    },
    galeria: {
      table: 'gallery_items',
      title: 'Galeria',
      fields: [
        ['image_url', 'Endereço da imagem', 'url'],
        ['caption', 'Legenda', 'text'],
        ['sort_order', 'Ordem', 'number']
      ],
      defaults: { published: false, sort_order: 0 }
    },
    parceiros: {
      table: 'partners',
      title: 'Parceiros',
      fields: [
        ['name', 'Nome', 'text'],
        ['description', 'Descrição', 'text'],
        ['sort_order', 'Ordem', 'number']
      ],
      defaults: { published: false, sort_order: 0 }
    }
  };
  const spec = specs[section];

  async function login(e) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setNotice(error ? 'Não foi possível entrar. Confira o e-mail e a senha.' : '');
    setBusy(false);
  }

  async function load() {
    if (!supabase || !allowed || !spec) return;
    const { data, error } = await supabase
      .from(spec.table)
      .select('*')
      .order(section === 'resultados' ? 'year' : 'sort_order', { ascending: section !== 'resultados' });
    if (error) setNotice('Não foi possível carregar os dados: ' + error.message);
    else setItems(data || []);
  }

  useEffect(() => {
    load();
  }, [section, allowed]);

  async function save(e) {
    e.preventDefault();
    setBusy(true);
    const values = { ...draft };
    delete values.id;
    delete values.created_at;
    delete values.updated_at;
    const { error } =
      editing === 'new'
        ? await supabase.from(spec.table).insert(values)
        : await supabase.from(spec.table).update(values).eq('id', editing);
    setNotice(error ? 'Erro ao salvar: ' + error.message : 'Alterações salvas.');
    setBusy(false);
    if (!error) {
      setEditing(null);
      await load();
      await refresh();
    }
  }

  async function remove(id) {
    if (!window.confirm('Excluir este item?')) return;
    const { error } = await supabase.from(spec.table).delete().eq('id', id);
    setNotice(error ? 'Erro ao excluir: ' + error.message : 'Item excluído.');
    if (!error) {
      load();
      refresh();
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.from('site_profile').update(draft).eq('id', 1);
    setNotice(error ? 'Erro ao salvar: ' + error.message : 'Perfil atualizado.');
    setBusy(false);
    if (!error) refresh();
  }

  if (!supabase)
    return (
      <div className="auth">
        <div className="auth-card">
          <b className="logo-mark">RC.</b>
          <h1>Painel do Renato</h1>
          <p>A configuração do banco ainda não foi concluída. O acesso será liberado após conectar o Supabase.</p>
          <a href="/">Voltar ao site</a>
        </div>
      </div>
    );
  if (!session)
    return (
      <div className="auth">
        <div className="auth-card">
          <b className="logo-mark">RC.</b>
          <p className="eyebrow dark-eye">ÁREA RESTRITA</p>
          <h1>Bem-vindo de volta.</h1>
          <p>Entre para cuidar do site do Renato.</p>
          <form onSubmit={login}>
            <label>
              E-mail
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label>
              Senha
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            <button className="button primary" disabled={busy}>
              {busy ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
          {notice && (
            <p role="alert" className="notice">
              {notice}
            </p>
          )}
          <a href="/">Voltar ao site</a>
        </div>
      </div>
    );
  if (!allowed)
    return (
      <div className="auth">
        <div className="auth-card">
          <AlertCircle />
          <h1>Acesso não autorizado</h1>
          <p>Esta conta não está cadastrada como administradora.</p>
          <button onClick={() => supabase.auth.signOut()}>Sair</button>
        </div>
      </div>
    );
  return (
    <div className="dashboard">
      <aside>
        <a href="/" className="dash-brand">
          RC<span>.</span> <small>PAINEL</small>
        </a>
        <p className="sidebar-label">GERENCIAR</p>
        <nav>
          {[
            ['visao', 'Visão geral'],
            ['perfil', 'Perfil do atleta'],
            ['resultados', 'Resultados'],
            ['galeria', 'Galeria'],
            ['parceiros', 'Parceiros']
          ].map(([id, label]) => (
            <button
              key={id}
              className={section === id ? 'active' : ''}
              onClick={() => {
                setSection(id);
                setEditing(null);
                setDraft(id === 'perfil' ? profile : {});
                setNotice('');
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <button className="logout" onClick={() => supabase.auth.signOut()}>
          <LogOut size={17} /> Sair
        </button>
      </aside>
      <div className="dash-main">
        <header>
          <span>PORTFÓLIO DO ATLETA</span>
          <a href="/" target="_blank">
            Ver site <ArrowUpRight size={16} />
          </a>
        </header>
        <main>
          <p className="eyebrow dark-eye">ÁREA ADMINISTRATIVA</p>
          <h1>{spec ? spec.title : section === 'perfil' ? 'Perfil do atleta' : 'Olá! Vamos cuidar do site.'}</h1>
          <p className="dash-sub">
            {spec
              ? 'Adicione, edite e escolha o que aparece no site.'
              : section === 'perfil'
                ? 'Atualize os textos e links principais.'
                : 'Tudo o que você precisa para manter a trajetória de Renato atualizada.'}
          </p>
          {notice && (
            <p className="notice" role="status">
              {notice}
            </p>
          )}
          {section === 'visao' && (
            <>
              <div className="overview-grid">
                {[
                  ['Resultados', results.length, 'resultados'],
                  ['Fotos', photos.length, 'galeria'],
                  ['Parceiros', partners.length, 'parceiros']
                ].map(([label, count, to]) => (
                  <button onClick={() => setSection(to)} key={label}>
                    <span>{label} publicados</span>
                    <strong>{count}</strong>
                    <small>
                      Gerenciar <ArrowUpRight size={14} />
                    </small>
                  </button>
                ))}
              </div>
              <div className="welcome">
                <h2>Um espaço para contar a história.</h2>
                <p>Atualize os resultados, a galeria e as informações do atleta sempre que precisar.</p>
                <button className="button primary" onClick={() => setSection('resultados')}>
                  Gerenciar resultados
                </button>
              </div>
            </>
          )}
          {section === 'perfil' && (
            <form className="edit-form" onSubmit={saveProfile}>
              {[
                ['name', 'Nome'],
                ['eyebrow', 'Apresentação curta'],
                ['headline', 'Frase de destaque'],
                ['intro', 'Sobre o atleta'],
                ['instagram', 'Link do Instagram'],
                ['hero_image', 'Endereço da foto principal']
              ].map(([field, label]) => (
                <label key={field}>
                  {label}
                  {field === 'intro' ? (
                    <textarea
                      value={draft[field] ?? profile[field] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                    />
                  ) : (
                    <input
                      value={draft[field] ?? profile[field] ?? ''}
                      onChange={(e) => setDraft({ ...draft, [field]: e.target.value })}
                    />
                  )}
                </label>
              ))}
              <button className="button primary" disabled={busy}>
                <Save size={16} /> Salvar perfil
              </button>
            </form>
          )}
          {spec && (
            <>
              <div className="list-toolbar">
                <span>
                  {items.length} {items.length === 1 ? 'item' : 'itens'}
                </span>
                <button
                  className="button primary"
                  onClick={() => {
                    setEditing('new');
                    setDraft(spec.defaults);
                  }}
                >
                  <Plus size={17} /> Adicionar
                </button>
              </div>
              {editing && (
                <form className="edit-form" onSubmit={save}>
                  <div className="form-heading">
                    <h2>
                      {editing === 'new' ? 'Adicionar' : 'Editar'} {spec.title.toLowerCase()}
                    </h2>
                    <button type="button" onClick={() => setEditing(null)} aria-label="Fechar">
                      <X />
                    </button>
                  </div>
                  {spec.fields.map(([field, label, type]) => (
                    <label key={field}>
                      {label}
                      <input
                        required={field !== 'description'}
                        type={type}
                        value={draft[field] ?? ''}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            [field]: type === 'number' ? Number(e.target.value) : e.target.value
                          })
                        }
                      />
                    </label>
                  ))}
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={!!draft.published}
                      onChange={(e) => setDraft({ ...draft, published: e.target.checked })}
                    />{' '}
                    Exibir no site
                  </label>
                  <button className="button primary" disabled={busy}>
                    <Save size={16} /> Salvar
                  </button>
                </form>
              )}
              <div className="admin-list">
                {items.map((item) => (
                  <article key={item.id}>
                    <div>
                      <strong>{item.event || item.caption || item.name}</strong>
                      <small>{item.year || item.description || item.image_url}</small>
                    </div>
                    <span className={item.published ? 'badge live' : 'badge'}>
                      {item.published ? 'Publicado' : 'Rascunho'}
                    </span>
                    <button
                      onClick={() => {
                        setDraft(item);
                        setEditing(item.id);
                      }}
                      aria-label="Editar"
                    >
                      <Pencil size={17} />
                    </button>
                    <button onClick={() => remove(item.id)} aria-label="Excluir">
                      <Trash2 size={17} />
                    </button>
                  </article>
                ))}
                {!items.length && !loading && <p>Nenhum item cadastrado ainda.</p>}
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
