# treatwish. — Plano do projeto em fases

Documento de decisões. Separa o que **já está definido** (briefing) do que é **sugestão** (marcado como tal).

## Fase 1 — Validação (agora) · custo alvo ≈ £80

| Item | Status | Custo |
|---|---|---|
| Landing page de pré-lançamento (en-GB, mobile-first) | **Feita** (`landing/`) | £0 |
| Lista de espera (Netlify Forms, plano gratuito: 100 envios/mês) | Pronta no código, falta publicar | £0 |
| Política de privacidade da lista de espera | Rascunho, campos destacados a preencher | £0 |
| Hospedagem (Netlify, plano gratuito) | Sugestão, aguardando seu OK | £0 |
| Domínio treatwish.co.uk ou .com | Verificar disponibilidade, comprar só com seu OK | ≈ £10 |
| Fotografia lifestyle licenciada | A escolher (Unsplash/Pexels, licença gratuita) | £0 |
| Anúncios experimentais (Meta/TikTok) com links UTM | Depois do domínio | ≈ £70 |

**Métricas a acompanhar:** visitas, inscrições, taxa de conversão (inscrições ÷ visitas), custo por inscrição por canal (via campos UTM já capturados no formulário), respostas sobre o preço de £11.90 e categorias mais desejadas.

**Antes de publicar:** preencher os campos destacados em `privacy.html` (nome do responsável, endereço, e-mail de contato, data). Sem isso a política não cumpre o UK GDPR.

## Fase 2 — Estrutura comercial e jurídica
Fornecedor de benefícios (Spendstream / Vaboo), banco e processador de pagamentos, revisão jurídica (Gambling Act 2005, CAP Code), constituição da TREATWISH LTD, VAT. Nenhum código nesta fase além de ajustes na landing.

## Fase 3 — Website comercial (só após Fase 2)
Sugestão de stack (do briefing): Next.js + TypeScript + Tailwind, Supabase (Postgres + Auth), Vercel ou Cloudflare. A landing atual é HTML/CSS estático de propósito: zero dependências, carrega rápido e pode ser migrada para componentes Next.js depois (cores e fontes já como variáveis CSS = futuros tokens do Tailwind).
Pagamentos atrás de uma interface própria (adapter) para trocar de processador sem reescrever.

## Fase 4 — Lançamento das assinaturas
Converter a lista de espera, medir retenção e uso, validar economia unitária.

## Fase 5 — Sorteios
Somente após validação jurídica, prêmio garantido e processador aprovado. Rota gratuita genuína obrigatória.

## Fase 6 — App (React Native/Expo) e expansão

## Decisões técnicas da landing
- **HTML estático, um arquivo**: sem build, sem custo, fácil de hospedar em qualquer lugar gratuito.
- **Netlify Forms**: gratuito, sem backend, com honeypot anti-spam; exporta CSV. Alternativa gratuita se preferir outra hospedagem: Brevo (plano free, já serve para e-mail marketing com double opt-in) ou Formspree (50/mês).
- **Sem cookies de rastreamento** por enquanto. Se adicionar Meta Pixel/TikTok Pixel para os anúncios, é preciso banner de consentimento (PECR) antes. Sugestão gratuita sem cookies: Cloudflare Web Analytics.
- **Logotipo**: reproduzido em texto (Playfair Display 800 + estrela dourada + ponto dourado). Quando houver o arquivo vetorial oficial (SVG), substituir pelo arquivo para fidelidade total.
- Nenhum parceiro, desconto, sorteio, vencedor ou depoimento fictício na página.
