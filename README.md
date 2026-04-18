# Claude Docs

Site de documentation pédagogique couvrant l'écosystème Claude : modèles, Claude.ai, API, Claude Code, MCP, Skills.

> **Contenu rédigé par l'agent Cowork.** Voir [COWORK.md](COWORK.md) pour toute modification de contenu.

## Stack

- **Next.js 14** (App Router, RSC)
- **TypeScript** strict
- **Tailwind CSS** + composants shadcn-style
- **next-intl** pour l'i18n (FR par défaut, EN prévu)
- **MDX** via `next-mdx-remote` (RSC)
- **Fuse.js** pour la recherche client-side
- **next-themes** pour le dark mode
- Déploiement cible : **Vercel**

## Installation

Prérequis : Node.js ≥ 18.17.

```bash
npm install
```

## Commandes

| Commande | Description |
|---|---|
| `npm run dev` | Serveur de développement (http://localhost:3000, redirige vers `/fr`) |
| `npm run build` | Build de production (construit l'index de recherche puis Next.js) |
| `npm run start` | Sert le build de production |
| `npm run typecheck` | Vérification TypeScript sans émission |
| `npm run build:search` | Régénère `public/search-index.json` (appelé par `build`) |

## Structure du projet

```
.
├── app/                    Routes Next.js (App Router)
│   └── [locale]/           Routes multilingues (fr, en)
├── components/
│   ├── layout/             Header, Sidebar, TOC, LanguageSwitcher, etc.
│   ├── mdx/                Composants exposés au MDX (Callout, CodeBlock, …)
│   └── ui/                 Primitives shadcn-style (button, card, dialog)
├── content/                ← Contenu édité par Cowork (cf. COWORK.md)
│   ├── fr/
│   └── en/
├── i18n/                   Config next-intl (routing, request config)
├── lib/                    Parsing contenu, navigation, recherche, TOC
├── messages/               Traductions UI (fr.json, en.json)
├── scripts/
│   └── build-search-index.ts   Génère l'index de recherche au build
├── COWORK.md               Guide pour l'agent de contenu
└── README.md               (ce fichier)
```

## Ajouter / modifier du contenu

**→ Voir [COWORK.md](COWORK.md).** Tout est documenté là : frontmatter, conventions, composants MDX, procédures.

## Déploiement sur Vercel

1. Pousser le repo sur GitHub.
2. Importer le projet dans Vercel (détection Next.js automatique).
3. Aucune variable d'environnement requise pour le MVP.

Le `npm run build` sur Vercel génère l'index de recherche avant la compilation Next.js — rien à configurer.

## Fonctionnalités

- Navigation auto-générée depuis `/content/`
- Fil d'Ariane, précédent/suivant, TOC latérale scroll-spy
- Recherche globale (Ctrl+K) via index statique
- Dark / light mode
- Bascule de langue avec fallback FR automatique si l'article EN manque
- SSG complet (toutes les pages pré-rendues)
- SEO : metadata Open Graph + Twitter Cards, sitemap, robots.txt

## Licence

Contenu et code propriétaires. Non officiel Anthropic.
