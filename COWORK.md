# COWORK.md — Guide agent pour la mise à jour du contenu

Ce document est destiné à l'agent **Cowork** (ou à tout contributeur qui ne touche qu'au contenu). Il documente **tout ce qu'il faut savoir pour ajouter ou mettre à jour un article sans ouvrir le code**.

> Règle d'or : ne modifie **jamais** un fichier en dehors de `/content/`. Les fichiers `app/`, `components/`, `lib/`, etc. sont gérés par les développeurs.

---

## 1. Arborescence du contenu

```
/content/
├── fr/                           ← langue par défaut, obligatoire
│   ├── 01-introduction/
│   │   ├── 01-quest-ce-que-claude.mdx
│   │   └── 02-modeles-disponibles.mdx
│   ├── 02-claude-ai/
│   ├── 03-api/
│   ├── 04-claude-code/
│   └── 05-mcp-et-skills/
└── en/                           ← miroir en anglais
    └── (même structure que fr/)
```

### Conventions de nommage

| Élément | Format | Exemple |
|---|---|---|
| Dossier de catégorie | `NN-slug-kebab` | `03-api` |
| Fichier d'article | `NN-slug-kebab.mdx` | `02-prompt-caching.mdx` |

- `NN` est un entier à **2 chiffres** (`01`, `02`, … `99`). Il définit l'ordre d'affichage dans la sidebar.
- `slug-kebab` est en minuscules, sans accents, mots séparés par des tirets.
- **Les catégories et les slugs doivent être identiques entre `fr/` et `en/`.** C'est le couple `(categorySlug, articleSlug)` qui relie les deux versions.

---

## 2. Frontmatter obligatoire

Chaque `.mdx` **doit** commencer par ce bloc YAML :

```yaml
---
title: "Titre lisible de l'article"
description: "Une phrase qui décrit l'article (pour le SEO et les cards)."
category: "claude-ai"
order: 1
lastUpdated: "2026-04-18"
version: "Claude Opus 4.7"
tags: ["débutant", "claude-ai"]
---
```

### Schéma des champs

| Champ | Type | Obligatoire | Règles |
|---|---|---|---|
| `title` | string | ✅ | Ne pas inclure de `#` — le titre est rendu en `<h1>` automatiquement. |
| `description` | string | ✅ | 1-2 phrases. Utilisé en meta description et dans les cards. |
| `category` | string | ✅ | **Doit matcher le slug du dossier parent** (sans le `NN-`). Ex : dossier `03-api/` → `category: "api"`. |
| `order` | number (int ≥ 0) | ✅ | Ordre dans la catégorie. Doit matcher le `NN` du fichier. |
| `lastUpdated` | string `YYYY-MM-DD` | ✅ | Date de dernière modification. Format ISO strict. |
| `version` | string | ❌ | Version du modèle/produit concerné (`Claude Opus 4.7`, `Claude 4.X`). |
| `tags` | string[] | ❌ | Tags libres. Sert à la recherche. |

**Le build échoue** si un frontmatter est invalide. Le message d'erreur pointe exactement le fichier en faute.

### Règle i18n importante

Entre `fr/` et `en/` :
- `title`, `description` et le **corps MDX** → traduits
- `category`, `order`, `tags` → **identiques** (ils définissent la structure)
- `lastUpdated` → peut différer (chaque langue a sa propre date)
- `version` → identique (c'est la même version du produit)

---

## 3. Composants MDX disponibles

Quatre composants sont utilisables directement dans le MDX — sans import à ajouter.

### `<Callout>`

Encadré typé pour attirer l'attention.

```mdx
<Callout type="info" title="Titre optionnel">
Contenu du callout. Accepte du Markdown et des éléments.
</Callout>
```

| Prop | Valeurs | Défaut |
|---|---|---|
| `type` | `info` \| `warning` \| `tip` \| `danger` | `info` |
| `title` | string | — |

### `<CodeBlock>`

Bloc de code avec titre et bouton de copie.

```mdx
<CodeBlock language="ts" filename="index.ts">
  const x = 42;
</CodeBlock>
```

> Pour des extraits simples, les triples backticks Markdown (` ```ts ` … ` ``` `) suffisent — ils bénéficient du syntax highlighting via rehype-pretty-code. Réservez `<CodeBlock>` aux cas où vous voulez un nom de fichier ou une interaction custom.

### `<Comparison>`

Tableau comparatif à 2 colonnes.

```mdx
<Comparison
  leftTitle="Claude.ai"
  rightTitle="API"
  items={[
    { label: "Interface graphique", left: true, right: false },
    { label: "Scriptable", left: false, right: true },
    { label: "Facturation", left: "Abonnement", right: "À l'usage" }
  ]}
/>
```

Les valeurs booléennes sont rendues avec des icônes check/cross. Les strings sont rendues telles quelles.

### `<FeatureCard>`

Carte mettant en avant une fonctionnalité.

```mdx
<FeatureCard
  title="Claude.ai"
  description="L'interface web grand public."
  href="/fr/docs/claude-ai/projects"
/>
```

| Prop | Type | Obligatoire |
|---|---|---|
| `title` | string | ✅ |
| `description` | string | ✅ |
| `href` | string | ❌ (rend la carte cliquable) |

---

## 4. Procédures

### Ajouter un nouvel article

1. Déterminer la catégorie cible (dossier existant dans `content/fr/`).
2. Choisir le prochain `NN` disponible (incrémenter le plus grand existant).
3. Créer **les deux fichiers** :
   - `content/fr/NN-categorie/NN-slug.mdx`
   - `content/en/NN-categorie/NN-slug.mdx` (même chemin, même slug)
4. Remplir les frontmatters (identiques côté structure, traduits côté texte).
5. Rédiger le contenu (voir § 5 pour le style).
6. Vérifier en local : `npm run dev` puis naviguer jusqu'à l'article.
7. Commiter.

### Si la traduction EN n'est pas prête

- Créer quand même le fichier `content/en/...mdx` avec seulement le frontmatter et **aucun corps**, OU
- Ne pas le créer du tout — le site affichera automatiquement la version FR avec un bandeau *« Traduction en cours — contenu affiché en français »*.

Le choix « fichier vide » a l'avantage de réserver le chemin et de rendre visible le TODO dans l'arborescence.

### Mettre à jour un article existant

1. Éditer le contenu MDX.
2. **Mettre à jour `lastUpdated`** au format `YYYY-MM-DD`.
3. Si la version du produit change, mettre à jour `version`.
4. Commiter.

### Ajouter une nouvelle catégorie

1. Créer les dossiers `content/fr/NN-slug-categorie/` et `content/en/NN-slug-categorie/`.
2. **Ajouter le label humain de la catégorie** dans [lib/navigation.ts](lib/navigation.ts) (c'est la seule exception à la règle « ne touche pas au code »). Si l'agent ne peut pas toucher ce fichier, demander à un dev de le faire.
3. Créer le premier article dans la nouvelle catégorie (sinon elle n'apparaîtra pas dans la sidebar).

### Supprimer un article

1. Supprimer le fichier dans `fr/` **et** dans `en/`.
2. Vérifier qu'aucun autre article ne pointe vers lui (liens internes). Le build ne détecte pas les liens cassés — à faire à la main via `grep`.

---

## 5. Style rédactionnel

- **Ton** : didactique, direct, tu ou vous selon la tonalité générale du site (vérifier la cohérence).
- **Longueur** : 300-800 mots par article pour le MVP. Plus long possible si le sujet le justifie.
- **Structure** : un `# H1` est généré automatiquement depuis le `title` du frontmatter — n'en ajoutez pas dans le corps. Utilisez `## H2` et `### H3`. Les H4+ ne sont pas rendus dans la TOC latérale.
- **Exemples de code** : toujours en français pour les commentaires/strings quand c'est pédagogique.
- **Liens internes** : format absolu avec locale : `[texte](/fr/docs/api/prompt-caching)`.

---

## 6. Sources officielles à surveiller

Pour garder la documentation à jour, consulter régulièrement :

| Source | Contenu | URL |
|---|---|---|
| Docs officielles | Référence complète de l'API, modèles, features | https://docs.claude.com |
| Anthropic News | Annonces produit, nouveaux modèles | https://www.anthropic.com/news |
| Claude Code releases | Changelog du CLI et des extensions | https://github.com/anthropics/claude-code/releases |
| MCP | Spéc et serveurs officiels | https://modelcontextprotocol.io |
| Anthropic status | Incidents, dépréciations de modèles | https://status.anthropic.com |

**Rythme recommandé** : audit mensuel de ces sources, mise à jour des articles impactés. Pour chaque article touché, incrémenter `lastUpdated` et éventuellement `version`.

---

## 7. Checklist avant de commiter

- [ ] Frontmatter complet et valide (tous les champs obligatoires)
- [ ] `category` matche le slug du dossier
- [ ] `order` matche le `NN` du fichier
- [ ] `lastUpdated` mis à jour au format `YYYY-MM-DD`
- [ ] Version FR **et** EN créées (ou EN volontairement omise)
- [ ] `npm run build` passe (optionnel, mais recommandé pour les gros changements)
- [ ] Relu au moins une fois
