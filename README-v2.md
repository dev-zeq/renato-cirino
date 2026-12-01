# Portfólio Renato Cirino — versão em desenvolvimento

Site e painel React/Vite. O projeto deve ser implantado somente após revisão e testes. A branch de desenvolvimento preserva a versão anterior na main.

## Preparação

1. Execute `npm install` e copie `.env.example` para `.env.local`.
2. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` com a URL e a chave pública do projeto exclusivo do Renato. Nunca coloque uma chave secreta no navegador.
3. `npm run dev` inicia a prévia; `npm run build` gera `dist/` e copia as fotos existentes. Configure a Cloudflare com build `npm run build` e diretório `dist` quando esta versão substituir a main.
4. A rota `/admin` usa autenticação Supabase. Crie as contas Auth manualmente com endereços confirmados de Ezequiel e Bruna e insira os UUIDs em `public.site_admins` usando o painel SQL do Supabase. Contas não listadas não podem editar dados.
5. Feche o cadastro público em Auth e verifique as políticas RLS antes de colocar o painel online. Teste leitura anônima, login, edição, rascunhos e acesso negado a contas não cadastradas.

As imagens são provisórias; confirme as autorizações antes da publicação definitiva. Os tempos são resultados de provas, não recordes pessoais. O conteúdo do banco pode ser revisado no painel.
