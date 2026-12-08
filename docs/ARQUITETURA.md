# treatwish. — Plano do produto real (site + app)

Status: **aprovado** · 7 dez 2026 · Atualizado: site final sem lista de espera, pagamentos em sandbox (ver `GO-LIVE.md`)
Complementa o `PLANO.md` (fases de negócio). Aqui fica o plano técnico.

---

## 1. A ideia em uma frase

Um único código (monorepo) com **duas portas de entrada**: o **site** (Next.js), simples, que vende e gerencia a assinatura, e o **app** (Expo, iOS e Android), onde o membro usa os benefícios. Os dois falam com o **mesmo backend** (Supabase/Postgres) e compartilham a **mesma lógica em TypeScript**.

```
                ┌──────────── packages/ (código compartilhado) ────────────┐
                │ core: tipos, regras, preço, validação (zod)              │
                │ payments: interface única + adaptadores de processador   │
                │ db: schema, migrações, cliente Supabase tipado           │
                │ tokens: cores, fontes, espaçamentos da marca             │
                └───────────────┬─────────────────────────┬────────────────┘
                                │                         │
                    apps/web (Next.js)           apps/mobile (Expo)
                    site público + conta         benefícios, cartão digital,
                    + checkout                   cashback, sorteios (depois)
                                │                         │
                                └──────── Supabase ───────┘
                          Postgres + Auth + RLS + funções/webhooks
```

## 2. O que fica no site e o que fica no app

| Site (mais básico) | App (onde está o produto) |
|---|---|
| Home, Como funciona, Preço, Benefícios (visão geral), FAQ, Sobre, Contato | Catálogo de benefícios e descontos |
| Páginas legais: Termos, Privacidade, Cookies, Política de cancelamento | Cartão de membro digital |
| Criar conta / entrar | Cashback e gift cards |
| **Assinar (£11.90/mês)** e checkout | Sorteios e entradas (só após aprovação jurídica) |
| Minha conta: status, faturas, cartão, **cancelar fácil** | Notificações, favoritos, histórico |
| Botões "Baixar o app" | Login com a mesma conta do site |

**Por que vender a assinatura no site e não dentro do app:** a Apple e o Google cobram 15 a 30% em compras dentro do app quando se trata de conteúdo digital. Benefícios usados no mundo real (descontos em lojas) podem ter regras diferentes, mas isso precisa ser confirmado nas diretrizes vigentes de cada loja antes do lançamento do app. Vender pelo site mantém essa decisão aberta e o app funciona só com login. Sorteios dentro de app também têm regras próprias da Apple (a empresa precisa ser a organizadora e publicar regulamento); revisar na Fase 6.

## 3. Stack proposta

| Camada | Escolha | Por quê |
|---|---|---|
| Monorepo | pnpm + Turborepo | um repositório, builds rápidos, pacotes compartilhados |
| Site | Next.js (App Router) + TypeScript + Tailwind | SEO, rápido no celular, renderização no servidor |
| App | Expo (React Native) + Expo Router | um código para iOS e Android, reaproveita a lógica |
| Backend | Supabase: Postgres, Auth, Row Level Security, Edge Functions | um só lugar para dados e login dos dois apps; plano grátis para começar |
| Validação | zod (no `packages/core`) | as mesmas regras no site, no app e no servidor |
| E-mails | provedor transacional (ex.: Resend ou Postmark), atrás de uma interface | confirmação, recibo, aviso de cobrança; escolha depois |
| Hospedagem do site | **sugestão: Cloudflare (grátis, permite uso comercial)** ou Netlify | o plano grátis da Vercel (Hobby) não permite uso comercial; o pago custa cerca de US$20/mês |
| Testes | Vitest (lógica) + Playwright (fluxos do site) | checkout e cancelamento testados de ponta a ponta |

O design do site reaproveita a landing atual: as cores, fontes e o wordmark viram `packages/tokens`, usados pelo Tailwind no site e pelo tema do app. **Nada é redesenhado.**

## 4. Pagamentos: camada modular, sandbox primeiro

Nenhum processador está aprovado ainda (candidatos: Cashflows, DNA Payments, Acquired.com). Por isso o código nunca chama um processador diretamente, só uma interface nossa:

```ts
interface PaymentProvider {
  startCheckout(input: { memberId; planId; returnUrl }): Promise<{ redirectUrl }>  // página de pagamento hospedada pelo processador
  cancelSubscription(subscriptionId): Promise<void>
  updatePaymentMethod(memberId): Promise<{ redirectUrl }>
  parseWebhook(request): Promise<NormalisedEvent>   // "pagamento ok", "falhou", "cancelada", "reembolso"...
}
```

- **Agora:** `SandboxProvider`, um processador falso que simula aprovação, recusa, 3-D Secure e falha de renovação. O fluxo inteiro (assinar → ativo → renovar → falhar → cancelar) funciona e é testado **sem cobrar ninguém**.
- **Depois:** um adaptador por processador (`CashflowsProvider`, `DnaProvider`, `AcquiredProvider`). Trocar = mudar uma variável de ambiente.
- **Página hospedada pelo processador**: os dados do cartão nunca passam pelo nosso servidor. Isso mantém o PCI DSS no nível mais simples (SAQ A).
- **Trava de segurança:** `PAYMENTS_MODE=sandbox` por padrão. O modo `live` só liga com `PAYMENTS_LIVE_APPROVED=true` **e** um adaptador real pronto. Em sandbox o site inteiro funciona (cadastro, pagamento, conta, cancelamento), com um aviso "Test mode" no topo. Sorteios: `DRAWS_ENABLED` + `DRAWS_LEGAL_APPROVED`.
- Todo evento do processador fica gravado (`payment_events`), com proteção contra evento duplicado.

### Checklist antes de cobrar de verdade
1. TREATWISH LTD constituída, com número da empresa e conta bancária empresarial.
2. Processador aprovado para **assinatura recorrente** neste modelo de negócio (contrato assinado, MCC definido).
3. Decisão sobre VAT (registro e como aparece no preço "£11.90 incl. VAT").
4. Termos de assinatura, política de cancelamento e reembolso revisados por advogado, incluindo as novas regras de assinaturas do DMCC Act 2024 (avisos de renovação, cancelamento fácil). Confirmar com o jurídico quais já estão em vigor.
5. Fornecedor de benefícios contratado (Spendstream ou Vaboo), para que o que vendemos exista.
6. Teste completo no ambiente de testes do processador escolhido.

## 5. Dados (primeira versão)

`profiles` · `memberships` (status: pending, active, past_due, cancelled) · `subscriptions` · `invoices` · `payment_events` · `consents` (marketing, cookies, com data e versão do texto) · `waitlist` (importada da landing) · `audit_log`.
Depois: `benefits`, `redemptions`, `cashback`, `draws`, `draw_entries` (com rota de entrada gratuita).
Toda tabela com Row Level Security: cada membro só lê os próprios dados.

## 6. Estrutura de pastas

```
treatwish/
  apps/
    web/          Next.js (site)
    mobile/       Expo (app) — criado na Fase 6
  packages/
    core/         tipos, regras, preço, zod
    payments/     interface + SandboxProvider (+ adaptadores reais depois)
    db/           migrações SQL, tipos gerados
    tokens/       marca
  supabase/       config local, seed
  docs/
```

## 7. Fases de construção

| Fase | O que entrega | Precisa de algo seu? |
|---|---|---|
| **A. Base** | Monorepo, tokens da marca, site público completo em Next.js (home, como funciona, preço, FAQ, sobre, contato, legais), mobile-first e bonito no desktop/tablet | Não. Começo assim que você aprovar |
| **B. Contas** | Supabase local, cadastro/login por e-mail, área "Minha conta", banco com RLS | Para publicar: criar projeto Supabase (grátis) |
| **C. Pagamentos sandbox** | Camada de pagamento, checkout, renovação, falha, cancelamento em 2 cliques, faturas, e-mails de teste | Não |
| **D. Publicação de testes** | Site num endereço de testes, com `PAYMENTS_MODE=sandbox` | Seu OK para repositório GitHub, hospedagem e domínio |
| **E. Go-live** | Adaptador do processador escolhido + checklist da seção 4 | Processador aprovado, jurídico, empresa |
| **F. App** | Expo usando os mesmos pacotes: login, cartão, benefícios | Contas Apple Developer (US$99/ano) e Google Play (US$25 uma vez) |
| **G. Benefícios e sorteios** | Integração com o fornecedor, sorteios com rota gratuita | Contratos e aprovação jurídica |

Enquanto a Fase E não acontece, a landing com lista de espera pode continuar sendo o que o público vê.

## 8. Custos previstos (para começar)
Repositório GitHub privado: grátis · Supabase: grátis no início (o plano grátis pausa projetos parados; no lançamento, Pro ≈ US$25/mês) · Hospedagem Cloudflare/Netlify: grátis · Domínio: ≈ £10/ano · E-mail transacional: grátis até alguns milhares/mês. Nada é contratado sem o seu OK.
