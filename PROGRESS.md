# Progresso — Renato Cirino
## 01/10/2026 — Base V1
Concluído: estrutura HTML/CSS/JS, visual esportivo escuro com verde-lima, hero gráfico, apresentação, conquistas, resultados com filtro por ano, parceiro Fibra Sports em texto, contato pelo Instagram, favicon e acessibilidade básica.
Fonte: planejamento do Notion. Nenhum tempo incerto foi incluído como recorde pessoal.
Pendências: fotografias reais/originais, logo oficial do patrocinador, história pessoal, treinador/equipe, recordes pessoais confirmados, galeria, domínio e publicação no GitHub Pages.
Publicação: ainda não configurada. Código inicial pronto para revisão.
Verificações: sintaxe JS, filtros de todos os anos/contagem, arquivos locais, IDs únicos e âncoras aprovados. Validação visual mobile/desktop pendente: o ambiente não possui navegador instalado.

## 01/10/2026 — Fotos temporárias
Sete JPGs recebidos, inspecionados e copiados com nomes descritivos para assets/images, sem alterar os originais. Foto com roda-gigante no hero; seis fotos na galeria, incluindo Ezequiel filmando com gimbal. Galeria abre os arquivos completos; carregamento lazy, dimensões e textos alternativos. Arte Rio do Rastro preservada integralmente. Fotos originais/autorização e logo oficial seguem pendentes. Publicação GitHub Pages e validação visual seguem pendentes.

## 01/12/2026 — Domínio e V2 em desenvolvimento

- Domínio renatocirino.com.br registrado no Registro.br, com expiração em 01/12/2027. Zona criada no plano gratuito da Cloudflare; servidores de nomes trocados no Registro.br. A ativação/propagação ainda precisa ser confirmada.
- Cloudflare Pages: repositório dev-zeq/renato-cirino selecionado; criação e implantação do projeto ainda pendentes. Não publicar a versão anterior automaticamente; combinar a publicação da V2 após revisão.
- Criado o projeto Supabase dedicado renato-cirino na organização escolhida da Bruna, região sa-east-1. O banco contém perfil, sete resultados, seis itens de galeria, parceiros e lista de administradores; fotos são provisórias e devem ter autorização confirmada.
- Tabelas com RLS ativo: leitura pública dos itens publicados; escrita restrita à lista de administradores. Testado: leitura anônima de sete resultados e nenhuma alteração por usuário não autorizado. Verificador de segurança do Supabase sem alertas no momento da consulta.
- Branch feat/renato-v2 contém a implementação inicial React/Vite do site e do painel para editar perfil, resultados, galeria e parceiros, com login Supabase. A main original está preservada.
- Os e-mails dos dois administradores foram informados na conversa; contas Auth ainda não foram criadas ou autorizadas no banco. Nenhuma senha foi configurada e o painel ainda não está disponível.
- Instalação de dependências e build não foram concluídos porque o ambiente não conseguiu resolver registry.npmjs.org. Sintaxe de data.js e copy-assets.mjs verificada com node --check; interface JSX, visual e fluxos completos ainda precisam de testes. Sem package-lock enquanto a instalação não for concluída.
- Próximas etapas: instalar dependências em ambiente com acesso à internet; validar build, imagens e visual em telas grandes e pequenas; criar as duas contas Auth e autorizar seus UUIDs; testar login, edições, rascunhos e restrição de acesso; configurar URL e chave publicável Supabase; revisar dados e autorização das fotos; só então concluir Cloudflare Pages e associar domínio.
- O Notion não aceitou atualizar o planejamento porque o espaço atingiu o limite de blocos do plano gratuito.

## 01/12/2026 — Primeira V2 no ar

- A pedido de Ezequiel, a nova versão foi integrada à main e publicada na Cloudflare Pages: https://renato-cirino.pages.dev/ . Projeto conectado ao Supabase com chave publicável e implantação automática pela main.
- A Cloudflare concluiu o build e a implantação; página inicial, foto principal e filtro por ano foram conferidos no navegador. O endereço /admin exibe a tela de login; o fluxo autenticado ainda não foi testado, pois as duas contas administrativas ainda precisam ser criadas e autorizadas.
- O domínio renatocirino.com.br ainda aguarda a conclusão da transferência/propagação de DNS; a Cloudflare não permitiu associá-lo ao Pages até a ativação da zona. Repetir a vinculação após ativação; verificar certificado e acesso com e sem www.
- As fotos atuais são provisórias. A Fibra Sports não é patrocinadora atual; não incluí-la na lista de parceiros. O usuário concordou em manter por enquanto fotos históricas com o uniforme.

## 01/12/2026 — Redesign V3 (branch feat/redesign-v3)

- O que mudou: criação de `src/Site.jsx` e `src/site.css` com direção editorial esportiva de performance mantendo `Admin` e Supabase intactos em `src/main.jsx` e `src/style.css`; novo Hero dividido no desktop (sem corte de rosto) e empilhado no mobile com barra de métricas reais; faixa marquee com suporte a `prefers-reduced-motion`; seção Sobre com pilares e foto vertical; seção Conquistas com card tipográfico da Rio do Rastro Marathon (`2×`) e 4 cards alinhados em `src/data.js` (arte `renato-rio-do-rastro-campeao.jpg` movida apenas para a galeria); seção Resultados com resumo dinâmico, filtro por ano em pílulas e números tabulares; Galeria sem cortes deformados com Lightbox acessível (`Esc`, `←`, `→`); seção Parcerias sempre visível sem menção textual à Fibra Sports; CTA final e rodapé completos; meta tags Open Graph/Twitter, fontes Google (`Barlow Condensed`, `DM Sans`, `JetBrains Mono`) e cópia do `favicon.svg` em `copy-assets.mjs`.
- Verificações: `npm run build` concluído sem erros (`dist/assets/favicon.svg` e 7 imagens presentes); inspeção visual e funcional via navegador local em `1440×900` e `390×844` (hero, header ao rolar, menu mobile, filtro de anos, resumo `7 provas / 3 vitórias / 5 pódios`, galeria em 3 colunas no desktop / 2 no mobile, lightbox, seção Parcerias, ausência de overflow horizontal e rota `/admin`), com zero ocorrências textuais de `fibra` em `src/` e `index.html` (apenas o nome do arquivo histórico em `src/data.js`).
- Pendências: fotos novas horizontais e autorizadas sem uniforme antigo, logo oficial de futuros parceiros, contatos comerciais confirmados (e-mail/WhatsApp/Mídia Kit se houver) e atualização no Notion (indisponível/sem ferramenta nesta sessão; limite de blocos registrado anteriormente).


## 01/12/2026 — Atualização dos destaques da V3

- Os números do topo, a credencial da Rio do Rastro e os cards de conquistas passaram a usar os resultados publicados; os totais se referem aos resultados cadastrados, não à carreira inteira. O efeito de revelação acompanha novas fotos, parceiros e resultados carregados.
- Verificações: build local da V3 concluído; teste de renderização com resultados alterados e vazios confirmou que os destaques acompanham os dados. Nesta sessão não foi possível conferir o navegador ou a implantação pública.
- Renato foi vice-campeão da SC21K de 2026, conforme informado pelo usuário; faltam distância e tempo para cadastrar o resultado corretamente. As contas e o fluxo autenticado do painel permanecem pendentes de configuração e teste.
