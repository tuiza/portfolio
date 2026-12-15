# tuiza.dev — Portfolio de Luiza Marlene

Portfolio pessoal construído com **Next.js 14**, **TypeScript** e **Tailwind CSS**.

## Stack

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilo**: Tailwind CSS
- **Animações**: Framer Motion
- **Formulário**: React Hook Form + Zod
- **Notificações**: Sonner
- **Ícones**: Lucide React

## Como rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Estrutura

```
src/
├── app/                  # App Router (layout, page, sitemap, robots)
├── components/
│   ├── layout/           # Navbar, Footer
│   ├── sections/         # Hero, About, Services, Experience, Skills, Contact
│   ├── ui/               # Button, Badge, SectionTitle
│   └── seo/              # JsonLd (Schema.org)
└── lib/
    ├── data.ts            # ⭐ Todos os dados do portfolio
    └── utils.ts
```

## Como atualizar conteúdo

**Tudo está centralizado em `src/lib/data.ts`.**

- Mudar experiências → edite `experiences[]`
- Mudar skills → edite `skills[]`
- Mudar serviços → edite `services[]`
- Mudar info pessoal → edite `personalInfo`

## Deploy

### Vercel (recomendado — gratuito)
1. Crie conta em [vercel.com](https://vercel.com)
2. Importe este repositório
3. Configure o domínio `tuiza.dev` nas configurações

### Configurar domínio tuiza.dev na Vercel
1. Vá em Project → Settings → Domains
2. Adicione `tuiza.dev` e `www.tuiza.dev`
3. Aponte os DNS do seu provedor para a Vercel:
   - **A Record**: `76.76.21.21`
   - **CNAME**: `cname.vercel-dns.com`

## SEO

- Metadata completa configurada em `src/app/layout.tsx`
- Schema.org (JSON-LD) em `src/components/seo/JsonLd.tsx`
- Sitemap automático em `/sitemap.xml`
- robots.txt em `/robots.txt`
- Após deploy, adicione o site no [Google Search Console](https://search.google.com/search-console)
