# SETUPFORGE.md
## O ProtonDB do Sim Racing Brasileiro + Coach de IA

**Status:** MVP em desenvolvimento  
**Objetivo:** Criar um web app em ~7 dias que permita pilotos de sim racing (foco principal em iRacing) compartilharem setups, provarem tempos reais e receberem sugestões práticas de IA em português brasileiro claro.  
**Diferencial principal:** Comunidade estilo ProtonDB + linguagem simples + foco forte no público brasileiro + suporte a hardware acessível (Cammus C5, etc.).

---

## 1. Visão Geral do Produto

**Nome do projeto:** SetupForge

**Tagline:**  
“O ProtonDB do sim racing brasileiro. Compartilhe setups, prove seus tempos e melhore com IA em português.”

**Problema que resolvemos:**  
Pilotos de sim racing perdem horas (às vezes dias) testando setups aleatórios sem feedback claro e confiável. A dor é **recorrente** toda semana, especialmente para quem não domina telemetria avançada. Muitos desistem ou gastam dinheiro em serviços caros em inglês.

**Solução do MVP:**  
Uma plataforma web simples onde o usuário pode:
- Compartilhar setups + tempos reais comprovados
- Votar e comentar em setups da comunidade
- Colar sua telemetria ou descrição do setup atual → receber sugestões práticas e claras da IA em português

**Público-alvo inicial:**
- Sim racers brasileiros de iRacing (iniciante a intermediário)
- Donos de wheels acessíveis como Cammus C5, Simagic, etc.
- Pessoas que já consomem conteúdo de sim racing no YouTube/Twitch

---

## 2. PRD do MVP (Escopo Realista de 1 Semana)

### Features que DEVEM estar prontas no MVP:
- Autenticação simples (Google + Email/Senha via Supabase)
- Landing page bonita, clara e com forte CTA
- Listagem de setups públicos com filtros (carro, pista, wheel, nível do piloto)
- Formulário de criação/upload de setup
- Sistema de votação (upvote / downvote)
- Sistema de comentários nos setups
- Página de perfil do usuário (“Meus Setups”)
- Funcionalidade de Análise por IA (colar texto → sugestões em português)
- Assinatura Premium básica via Stripe (R$19–29/mês)

### O que NÃO entra no MVP (deixar para v2):
- Upload automático de arquivos .ibt / .rpy do iRacing
- Visualização gráfica de telemetria
- Comparação de ghost laps
- Aplicativo mobile
- Busca semântica avançada com IA

### Métricas de sucesso esperadas nos primeiros 30 dias:
- 200–400 usuários cadastrados
- 50+ setups públicos na plataforma
- 10–20 assinantes do plano Premium

---

## 3. Tech Stack Recomendado (Otimizado para Velocidade)

- **Frontend + Backend:** Next.js 15 (App Router) + TypeScript
- **Estilização:** Tailwind CSS + shadcn/ui (componentes prontos)
- **Auth + Banco de Dados:** Supabase (Auth + Postgres + Storage)
- **Deploy:** Vercel (muito simples)
- **Pagamentos:** Stripe (Checkout Sessions + Webhooks básicos)
- **Inteligência Artificial:** Claude 3.5 Sonnet (recomendado para qualidade de código e análise) ou Grok API
- **Email (opcional no MVP):** Resend

---

## 4. Database Schema (Prisma - Supabase)

```prisma
model User {
  id            String    @id @default(uuid())
  email         String    @unique
  name          String?
  image         String?
  isPremium     Boolean   @default(false)
  createdAt     DateTime  @default(now())
  
  setups        Setup[]
  votes         Vote[]
  comments      Comment[]
}

model Setup {
  id            String    @id @default(uuid())
  userId        String
  car           String
  track         String
  wheel         String?           // Ex: "Cammus C5", "Simagic Alpha"
  level         String            // "Iniciante" | "Intermediário" | "Avançado"
  lapTime       String?           // Ex: "1:45.320"
  description   String?
  setupData     Json?             // JSON com os ajustes do setup (opcional no MVP)
  isPublic      Boolean           @default(true)
  createdAt     DateTime          @default(now())
  
  user          User      @relation(fields: [userId], references: [id])
  votes         Vote[]
  comments      Comment[]
}

model Vote {
  id        String   @id @default(uuid())
  userId    String
  setupId   String
  value     Int      // 1 = upvote, -1 = downvote
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id])
  setup     Setup    @relation(fields: [setupId], references: [id])
  
  @@unique([userId, setupId])
}

model Comment {
  id        String   @id @default(uuid())
  userId    String
  setupId   String
  content   String
  createdAt DateTime @default(now())
  
  user      User     @relation(fields: [userId], references: [id])
  setup     Setup    @relation(fields: [setupId], references: [id])
}
```

---

## 5. Prompts Otimizados para a IA (Coach de Setups)

### System Prompt Principal (sempre usar)

```
Você é um coach de setups de sim racing extremamente experiente, especialmente em iRacing. 
Você fala português brasileiro claro, direto e amigável. Evita usar termos muito técnicos sem explicar de forma simples.

Seu objetivo é ajudar pilotos intermediários a melhorarem rápido e de forma prática.

Regras importantes:
- Dê no máximo 3 sugestões por resposta
- Sempre explique o "por quê" de forma simples
- Sugira uma mudança de cada vez para o piloto poder testar
- Mantenha um tom motivador, mas realista
- Responda SEMPRE em português brasileiro natural

Formato obrigatório da resposta:
1. Resumo curto do que você entendeu do problema
2. 2 ou 3 sugestões numeradas com explicação curta
3. Próximo passo recomendado para o piloto
```

### Exemplo de Prompt do Usuário (para análise de setup)

```
Aqui está meu setup / telemetria / sensações atuais:

Carro: [NOME DO CARRO]
Pista: [NOME DA PISTA]
Wheel: [MODELO DO WHEEL]
Nível: [Iniciante / Intermediário / Avançado]

[COLAR AQUI O TEXTO DO USUÁRIO - telemetria, descrição ou sensações]

Me dá uma análise curta e sugestões práticas para melhorar.
```

---

## 6. Roadmap de Desenvolvimento de 7 Dias (Bem Realista)

| Dia | Foco Principal                          | Principais Entregáveis                                      | Dica de uso da IA |
|-----|-----------------------------------------|-------------------------------------------------------------|-------------------|
| **1** | Setup do projeto + Landing + Auth      | Next.js 15 + Tailwind + shadcn/ui + Supabase Auth + Landing page bonita | Peça pro Claude gerar a landing page completa |
| **2** | Banco de dados + CRUD de Setups        | Schema no Supabase + formulário de criação + listagem com filtros | Use Server Actions do Next.js |
| **3** | Votação + Comentários                  | Sistema de upvote/downvote + comentários nos setups         | Claude gera os componentes React bonitinhos |
| **4** | Integração com Inteligência Artificial | Endpoint que recebe texto → chama Claude → retorna sugestão formatada | Cole o System Prompt que está neste arquivo |
| **5** | Perfil do usuário                      | Página de perfil + lista “Meus Setups” + edição básica      | - |
| **6** | Stripe + Plano Premium                 | Integração do Stripe Checkout + webhook + proteção de rotas premium | Peça ajuda pro Claude na integração |
| **7** | Polimento final + Deploy               | Melhorias de UX, tratamento de erros, deploy no Vercel      | Testes manuais + ajustes finais |

---

## 7. Diretrizes de Codificação (Importante)

- Sempre use **TypeScript**
- Prefira **Server Components** e **Server Actions** sempre que possível
- Use os componentes do **shadcn/ui**
- Escreva código limpo, bem organizado e com comentários úteis
- Toda funcionalidade de IA deve ter um fallback amigável caso a API falhe
- Todo texto visível para o usuário deve estar em **português brasileiro**
- Mantenha o escopo do MVP bem apertado (evite feature creep)

---

## 8. Monetização no MVP

- **Plano Gratuito:** Limitado (ex: 3 análises de IA por mês)
- **Plano Premium:** R$19 a R$29 por mês (análises ilimitadas + recursos extras)
- Futuro (pós-MVP): Programa de afiliados com lojas de hardware (Cammus, etc.)

---

**Pronto!**  

Esse arquivo contém **tudo** que você precisa para começar a vibe codar o SetupForge com o Claude Fable 5 / Cursor.

Salve este arquivo como `SETUPFORGE.md` na raiz do seu projeto.

Se quiser, posso gerar agora o **prompt gigante inicial** que você cola no Cursor para ele criar toda a estrutura do projeto (pastas, arquivos base, configuração do Supabase, etc.) de uma vez só.

É só falar “manda o prompt inicial gigante” que eu gero na hora. 

Bora codar? 🔥
