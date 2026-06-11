# SetupForge 🏁

> O ProtonDB do sim racing brasileiro. Compartilhe setups, prove seus tempos e melhore com IA em português.

[![CI](https://github.com/eduardotai/setupforge/actions/workflows/ci.yml/badge.svg)](https://github.com/eduardotai/setupforge/actions/workflows/ci.yml)

Plataforma web para sim racers compartilharem setups com evidência de tempo, votarem na comunidade e receberem sugestões de um coach de IA em português — com foco em hardware popular no Brasil (Cammus, Simagic, etc.).

## Status do MVP

| Feature | Status |
|---------|--------|
| Landing page | ✅ |
| Auth (e-mail + Google) | ✅ |
| Schema Supabase + RLS | ✅ |
| Explorar setups | 🔜 |
| Submit de setup | 🔜 |
| Detalhe + votação + comentários | 🔜 |
| Coach de IA | 🔜 |
| Meus setups | 🔜 |
| Stripe Pro (R$24/mês) | 🔜 |

Roadmap completo em [`SETUPFORGE.md`](./SETUPFORGE.md).

## Stack

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS v4** + componentes próprios estilo shadcn/ui
- **Supabase** — Auth (e-mail + Google), Postgres com RLS
- **Stripe** — assinatura Pro (R$24/mês)
- **react-hook-form + zod** — formulários e validação
- **lucide-react** — ícones

## Rodando localmente

```bash
git clone https://github.com/eduardotai/setupforge.git
cd setupforge
npm install
cp .env.example .env.local   # preencha as chaves
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### 1. Configurar o Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. No **SQL Editor**, cole e execute o conteúdo de `supabase/schema.sql`
3. Em **Authentication > Providers**, habilite **Email** e **Google**
   - Para o Google: crie credenciais OAuth no Google Cloud Console e cole o Client ID/Secret no painel do Supabase
   - Adicione `http://localhost:3000/auth/callback` (e a URL de produção) em **Authentication > URL Configuration > Redirect URLs**
4. Copie a URL e a anon key de **Settings > API** para o `.env.local`

### 2. Configurar o Stripe (opcional no início)

1. Crie um produto "Pole Position" com preço recorrente de R$24/mês
2. Copie o `price_id` para `STRIPE_PRICE_ID_PRO`

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento (Turbopack) |
| `npm run build` | Build de produção |
| `npm run start` | Servidor de produção |
| `npm run lint` | ESLint |

## Estrutura

```
app/
  (auth)/login, (auth)/cadastro   # páginas de autenticação
  auth/callback                   # callback OAuth / confirmação de e-mail
  page.tsx                        # landing page
actions/                          # Server Actions (auth, ...)
components/
  landing/                        # seções da landing
  auth/                           # formulários de login/cadastro
  ui/                             # primitivos (button, input, label)
lib/
  supabase/                       # clients (browser, server, middleware)
  validations/                    # schemas zod
  stripe.ts, utils.ts
types/                            # types do banco + helpers
supabase/schema.sql               # schema completo (tabelas + RLS + triggers)
```

## Banco de dados

Tabelas: `profiles`, `setups`, `ratings` (upvote/downvote), `comments`, `subscriptions` — todas com Row Level Security. A view `setup_stats` agrega score e contagens. O trigger `handle_new_user` cria o profile automaticamente no signup.

## Deploy

O projeto é otimizado para [Vercel](https://vercel.com). Configure as variáveis de ambiente do `.env.example` no painel da Vercel e aponte o domínio de produção no Supabase (redirect URLs).

## Licença

[MIT](./LICENSE)
