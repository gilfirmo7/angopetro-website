# ANGOPETRO — Website institucional (Next.js + TypeScript)

Migração do `index.html` estático para Next.js 15 (App Router), React 19 e TypeScript.

## Correr
```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck && npm run build
```

## Formulário
Server Action em `app/actions.ts` (validação no servidor, campo anti-spam, envio por Resend).
Na Vercel: Project Settings → Environment Variables → `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM` (ver `.env.example`).
Sem `RESEND_API_KEY` o formulário mostra uma mensagem a indicar e-mail/WhatsApp.

## Estrutura
- `app/` página, layout (fontes, metadados, JSON-LD), `sitemap.ts`, `robots.ts`, `actions.ts`
- `components/` `Header` e `ContactForm` são client components; o resto é renderizado no servidor
- `lib/content.ts` textos e dados dos serviços, sectores e metodologia
- `legacy-index.html.bak` versão estática anterior

## Notas
- A imagem do hero é ilustrativa (gerada por IA). Substituir por fotografia real da empresa quando existir.
- Falta política de privacidade; rever com um advogado a conformidade com a lei angolana de protecção de dados.
