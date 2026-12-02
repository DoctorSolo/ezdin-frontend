# ezDin / ORBIT

Redesign sci-fi minimalista da academia de educação financeira. Pacote de atualização para `DoctorSolo/ezdin-frontend` (React 19 + Vite 7 + Tailwind 4 + Lucide). Não modifica o backend, banco ou histórico do Git.

## Aplicar sobre o repositório

1. Crie uma branch e salve alterações locais: `git switch -c feat/orbit-ui`.
2. Extraia o ZIP em uma pasta separada. Copie o conteúdo de `src/` do pacote por cima de `src/` do seu frontend, preservando arquivos não presentes no pacote. Copie também `vercel.json` e, se útil, `.env.example`. Não substitua `package.json`, `package-lock.json`, `vite.config.js` ou seus assets.
3. `npm ci` (ou `npm install` se o lockfile não estiver disponível).
4. Para desenvolvimento local, execute o backend em `http://localhost:5000` e `npm run dev` no frontend. Use `.env.local` com `VITE_API_BASE_URL=http://localhost:5000`. Configure o backend local em Development, `Cookies__CrossSite=false` e `Cors__AllowedOrigins__0=http://localhost:5173` (ou a origem exibida pelo Vite).
5. `npm run build` para conferir o bundle de produção. Teste os fluxos abaixo antes de publicar.

Alternativa Linux (na pasta raiz do seu clone, substitua o caminho do pacote pelo real):

```sh
cp -a /caminho/ezdin-orbit/src/. src/
cp /caminho/ezdin-orbit/vercel.json .
npm ci
npm run dev
```

## Publicação Vercel + Render

Na Vercel, configure `VITE_API_BASE_URL=/` para Production e faça novo deploy. `vercel.json` redireciona `/api/*` para `https://ezdin-backend-aznf.onrender.com/api/*`. Se você mudar o domínio do Render, atualize o rewrite. O navegador trabalha com URLs relativas e envia cookies HttpOnly via proxy, não usa token em localStorage.

No Render mantenha `Cookies__CrossSite=false`, `Cors__AllowedOrigins__0=https://ezdin.vercel.app` (ou seu domínio real) e `AllowedHosts` com o host do Render e o frontend se necessário. Não adicione barras finais em origens. Não publique credenciais. Em modo local, não tente usar diretamente a API de produção sem configurar CORS, cookies e HTTPS apropriados.

## O que mudou

- Design system com tokens CSS centralizados, tema escuro, destaque menta, ícones Lucide e visualizações orbitais decorativas em CSS/SVG.
- Login e cadastro (nome opcional, senha mínima de 8 caracteres conforme DTO). O login verifica se o cookie foi aceito consultando `/api/auth/status` antes da navegação.
- Central de comando com XP (pontos reais), progresso, próxima missão, filtros e pesquisa funcional.
- Aulas com conteúdo em texto, desafio, feedback e novas tentativas. O servidor continua sendo a autoridade para correção e pontos.
- Perfil editável (nome e bio), data de cadastro e progresso.
- Administração: criar lição com os campos reais, listar contas, promover/rebaixar/excluir (com confirmação); rotas protegidas por `is_admin` no frontend e pelo backend.
- Layout adaptável, menu lateral recolhível no desktop, menu móvel, foco visível e movimento reduzido.

## Rotas preservadas

`/login`, `/register`, `/plataforma`, `/aula/:id`, `/perfil`, `/admin`, `/admin/users`. A rota `/` redireciona para login; usuários autenticados são encaminhados à plataforma. Mantidos os endpoints de autenticação, lições e administração do backend ASP.NET.

## Checklist de validação

- [ ] `npm ci` e `npm run build` sem erros.
- [ ] Cadastro, login e logout; atualizar a página mantém a sessão.
- [ ] Verificar que as requisições em produção são para `https://ezdin.vercel.app/api/...`.
- [ ] Buscar/filtrar lições; abrir aula pelo link direto; tentar uma resposta incorreta e depois correta; XP e progresso atualizam; revisar uma aula concluída sem receber pontos novamente.
- [ ] Editar nome/bio; recarregar página; conferir dados.
- [ ] Conta comum não acessa rotas administrativas. Admin cria uma missão e gerencia contas de teste.
- [ ] Testar teclado, foco e visual em 375px e 1440px.

## Observações

O pacote foi reconstruído com base nos arquivos públicos consultados do frontend e no ZIP do backend ASP.NET entregue anteriormente. Não é um clone completo do repositório; mantém sua configuração Vite, dependências, assets e histórico. Foram substituídas as páginas e os contextos principais e adicionado um wordmark orbital feito com Lucide (o logo original permanece no repositório). O nome ORBIT é uma denominação de design, não uma mudança de produto. Sem recursos externos, fontes remotas ou novas dependências npm. Não há mock de produção, níveis artificiais, streaks ou novos modelos de dados. A publicação e integração com o serviço real devem ser testadas pelo mantenedor.
