# Guia de Configuração — Webmail South Sea (`@southsea.com.br`)

Este guia ativa o recebimento e envio real de e-mails **a custo zero** dentro da intranet (`intranet/webmail.html`), aproveitando **Cloudflare + Resend + Vercel + Firebase**.

---

## 1. Migrar apenas o DNS: Hostinger → Cloudflare

> Você **não** precisa transferir o registro do domínio nem tirar o site da Vercel.

1. Crie uma conta gratuita em https://dash.cloudflare.com e adicione o domínio `southsea.com.br`.
2. Confira todos os registros DNS importados da Hostinger (principalmente os registros `A` / `CNAME` que apontam para a **Vercel**).
3. No painel da **Hostinger** → Domínios → `southsea.com.br` → **DNS / Nameservers**:
   - Substitua os 2 nameservers pelos 2 nameservers informados pela Cloudflare.
4. Aguarde a propagação (normalmente de 15 minutos a 2 horas).

---

## 2. Configurar Recebimento (Cloudflare Email Routing + Worker)

1. Na Cloudflare, abra **Email → Email Routing** e ative para `southsea.com.br` (ela adiciona os registros `MX` e `SPF` automaticamente).
2. No terminal local, faça o deploy do Worker já criado em `workers/email-inbound/`:
   ```bash
   cd workers/email-inbound
   npm install
   npx wrangler login
   npx wrangler secret put INBOUND_EMAIL_SECRET
   npx wrangler deploy
   ```
   > Use um segredo forte e aleatório (ex.: `openssl rand -hex 32`) e guarde-o — ele será o mesmo `INBOUND_EMAIL_SECRET` na Vercel.
3. De volta na Cloudflare → **Email → Email Routing → Routing rules**:
   - Ative a regra **Catch-all address** (`*@southsea.com.br`).
   - Action: **Send to a Worker** → selecione `southsea-email-inbound`.

---

## 3. Configurar Envio (Resend — 3.000 e-mails/mês grátis)

1. Crie uma conta gratuita em https://resend.com.
2. Vá em **Domains → Add Domain** e adicione `southsea.com.br`.
3. Copie os registros DNS (`DKIM` / `SPF` / `DMARC`) gerados pelo Resend e cole na Cloudflare.
4. Aguarde o domínio ficar **Verified**.
5. Em **API Keys**, crie uma chave com permissão de envio (`Sending access`).

---

## 4. Variáveis de Ambiente na Vercel

No painel da Vercel (Settings → Environment Variables), adicione:

| Variável | Descrição |
| :--- | :--- |
| `INBOUND_EMAIL_SECRET` | Mesmo segredo configurado no Cloudflare Worker |
| `RESEND_API_KEY` | Chave `re_...` criada no Resend |
| `EMAIL_DOMAIN` | `southsea.com.br` (opcional, já é o padrão) |
| `FALLBACK_CATCHALL_MAILBOX` | Opcional: ex. `contato@southsea.com.br` para receber e-mails enviados a endereços não cadastrados |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | JSON completo da chave de Conta de Serviço do Firebase (Project Settings → Service accounts → Generate new private key) |
| `FIREBASE_STORAGE_BUCKET` | `kanban-652ba.firebasestorage.app` (opcional, já é o padrão) |

Depois, faça um **Redeploy** na Vercel.

---

## 5. Criar suas caixas `@southsea.com.br`

1. Acesse a intranet → **Admin → Caixas de E-mail**.
2. Cadastre qualquer endereço desejado (ex.: `paulo@southsea.com.br`, `contato@southsea.com.br`, `comercial@southsea.com.br`) e vincule ao(s) e-mail(s) de login do(s) usuário(s) autorizado(s).
3. Abra **Webmail** na sidebar e comece a enviar/receber.

---

## 6. Build TypeScript / Vite

```bash
npm install
npm run typecheck      # Valida tipos em src/ e api/
npm run build:webmail  # Gera intranet/dist/webmail.js e webmail.css
```

> Para desenvolvimento contínuo do módulo de webmail: `npm run dev:webmail`.
