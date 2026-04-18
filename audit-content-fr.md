# Audit technique — articles `/content/fr/`

Date de l'audit : 2026-04-18
Sources officielles consultées : `platform.claude.com/docs/en/*` (ex-docs.claude.com, redirigé), `code.claude.com/docs/en/*`, `support.claude.com`.

Légende : ✅ OK — ⚠️ à vérifier / imprécis — ❌ périmé

---

## 01-introduction/01-quest-ce-que-claude.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| Model ID `claude-opus-4-7` dans l'exemple de code | ✅ | platform.claude.com/docs/en/about-claude/models/overview — "Claude API ID: claude-opus-4-7" | Aucune. |
| "interface web Claude.ai, une API pour les développeurs, Claude Code pour les tâches de programmation, et un ensemble d'extensions comme MCP et Skills" | ✅ | code.claude.com/docs/en/overview | Aucune. |

---

## 01-introduction/02-modeles-disponibles.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| "Opus 4.7, Sonnet 4.6 et Haiku 4.5" sont les derniers modèles | ✅ | platform.claude.com/docs/en/about-claude/models/overview — tableau "Latest models comparison" | Aucune. |
| "famille Claude 4" | ⚠️ | idem | Les 3 modèles actuels sont bien de génération 4, mais l'appellation "famille Claude 4" est informelle. La doc dit "Claude 4 models". OK tel quel, mais à surveiller au prochain palier majeur. |
| Frontmatter `version: "Claude 4.X"` | ✅ | — | Aucune. |
| Recommandation "Commencez par Sonnet" | ⚠️ | platform.claude.com — la doc officielle dit désormais "consider starting with Claude Opus 4.7 for the most complex tasks" mais ne conseille pas Sonnet comme défaut absolu | Reformuler : "Sonnet est le bon défaut pour la majorité des usages quotidiens ; Opus 4.7 est recommandé par Anthropic pour les tâches complexes (raisonnement poussé, coding agentique)." |

---

## 02-claude-ai/01-projects.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| Projects regroupent conversations + docs + instructions | ✅ | support.claude.com (fonctionnalité stable) | Aucune. |
| "instructions du projet (system prompt) s'appliquent à toutes les conversations" | ✅ | idem | Aucune. |
| *Omission :* pas de mention des limites (nb de projets, taille des knowledge files, éligibilité par plan) | ⚠️ | — | Envisager un ajout sur limites/plan si l'article est destiné à des utilisateurs qui arbitrent. Non prioritaire. |

---

## 02-claude-ai/02-artifacts.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| "Plus de 20 lignes environ", "autonome", "itératif" comme critères de création | ✅ | support.claude.com/en/articles/9487310 | Aucune. |
| "Formats supportés : Markdown, code, HTML/CSS/JS, SVG, Mermaid, React" | ✅ | idem | Aucune. |
| "Chaque modification crée une nouvelle version" | ✅ | idem | Aucune. |
| "Publier un Artifact… le contenu partagé n'est pas privé" | ✅ | idem | Aucune. |
| ❌ **"Les Artifacts n'ont pas accès à votre filesystem ni à des API externes arbitraires"** présenté sans nuance | ❌ | support.claude.com — existence de l'API `window.storage` pour Artifacts publiés (Pro/Max/Team/Enterprise, 20 MB/artifact, modes personal/shared) | Reformuler : pas d'accès au filesystem local ni aux API externes arbitraires, mais stockage persistant dédié via `window.storage` (publication requise). |
| **Omission : persistance des données (`window.storage`)** | ❌ | support.claude.com | Ajouter une section "Persistance des données" : plans éligibles, limite 20 MB/artifact, modes personal vs shared, publication requise. *Signature exacte de l'API encore à vérifier avant rédaction de snippets (limite par valeur non confirmée côté doc atteignable).* |

---

## 03-api/01-premiers-pas.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| "SDK officiels pour Python, TypeScript/JavaScript, Java, Go et Ruby" | ⚠️ | À revérifier sur platform.claude.com/docs/en/sdks (non fetché dans cet audit). L'ordre et la liste semblent correspondre aux SDKs officiels actuels, mais à confirmer contre la page SDK directement. | Vérifier la liste à jour avant re-certification. |
| URL `console.anthropic.com` | ✅ | Renvoie toujours vers le Console fonctionnel | Aucune. |
| `npm install @anthropic-ai/sdk` | ✅ | package officiel | Aucune. |
| Exemple avec `model: 'claude-opus-4-7'` | ✅ | cf. models overview | Aucune. |
| "API Batch… -50 %" | ✅ | platform.claude.com/docs/en/build-with-claude/batch-processing — "reducing costs by 50%" | Aucune. |
| "prompt caching pour diviser vos coûts par 10 sur les prompts longs" | ⚠️ | platform.claude.com/docs/en/build-with-claude/prompt-caching — les *cache reads* coûtent 0.1× le prix input, donc −90 % sur la portion cachée, pas ÷10 sur le coût total | Préciser : "~90 % de réduction sur la portion mise en cache". Le gain total dépend du ratio cache-hit. |
| `system` décrit comme simple string optionnel | ⚠️ | L'API accepte aussi un array de blocs (nécessaire pour cache_control). L'article suivant le montre, mais la description ici est simplifiée | Acceptable en article débutant ; pas d'action. |

---

## 03-api/02-prompt-caching.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| "tokens en cache coûtent ~10× moins cher" | ✅ | platform.claude.com — "Cache read tokens are 0.1 times the base input tokens price" | Aucune. |
| Coût relatif cache hit = "~10% du prix input" | ✅ | idem | Aucune. |
| "TTL par défaut : 5 minutes" | ✅ | idem — "By default, the cache has a 5-minute lifetime" | Aucune. |
| "TTL étendu (1h) en option" | ✅ | idem — "1-hour cache duration at additional cost" | Préciser le surcoût : 5-min write = 1.25× input, 1-h write = 2× input. |
| Champs `cache_creation_input_tokens`, `cache_read_input_tokens`, `input_tokens`, `output_tokens` | ✅ | idem | Aucune. |
| `cache_control: { type: 'ephemeral' }` | ✅ | syntaxe officielle | Aucune. |
| **Omission : coût d'écriture du cache (1.25× / 2×)** | ⚠️ | idem | À ajouter pour que le lecteur puisse calculer le seuil de rentabilité. |

---

## 04-claude-code/01-introduction.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| "VS Code, JetBrains" pour extensions IDE | ✅ | code.claude.com/docs/en/overview — tabs VS Code + JetBrains (IntelliJ, PyCharm, WebStorm) | Aucune. |
| "Applications Mac/Windows et interface claude.ai/code" | ✅ | idem — Desktop (macOS + Windows, incl. ARM64) + Web (`claude.ai/code`) | Aucune. |
| ❌ **`npm install -g @anthropic-ai/claude-code`** comme commande d'installation | ❌ | code.claude.com/docs/en/overview — la méthode recommandée actuelle est `curl -fsSL https://claude.ai/install.sh \| bash` (macOS/Linux/WSL) ou `brew install --cask claude-code` ou `winget install Anthropic.ClaudeCode`. L'install npm n'apparaît plus dans la doc "Get started" comme méthode recommandée. | Remplacer par les méthodes natives (script d'install pour macOS/Linux/WSL, Homebrew, WinGet, PowerShell). |
| "`claude` depuis n'importe quel dossier de projet" | ✅ | idem | Aucune. |
| Liste de capacités (Read/Write/Edit, shell, ripgrep, Git, MCP) | ✅ | idem | Aucune. |
| "Claude Code demande votre accord avant chaque action à effet secondaire" | ⚠️ | idem — vrai par défaut, mais il existe des modes (plan, auto-accept, bypass) qui nuancent | Déjà nuancé par "utilisez les modes de permission" ; OK. |
| "CLAUDE.md à la racine… injecté automatiquement" | ✅ | code.claude.com/docs/en/memory | La doc mentionne aussi une "auto memory" apprise entre sessions — à évoquer en follow-up. |

---

## 04-claude-code/02-slash-commands-et-hooks.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| Slash commands dans `.claude/commands/` | ✅ | code.claude.com/docs/en/skills (commands) | Aucune. |
| Hooks = commandes shell sur événements | ✅ | code.claude.com/docs/en/hooks | Aucune. |
| Exemple JSON `PostToolUse` avec `matcher` et `command` | ✅ | idem | Aucune. |
| "Hooks dans `~/.claude/settings.json` ou `.claude/settings.json`" | ⚠️ | idem — vrai, mais il existe aussi `.claude/settings.local.json`, policies managées, `hooks/hooks.json` dans un plugin, et frontmatter YAML de skill/agent | Enrichir : mentionner `settings.local.json` (gitignored) + plugins + skill/agent frontmatter. |
| Liste d'événements : PreToolUse, PostToolUse, Stop, UserPromptSubmit | ⚠️ | idem — la liste officielle compte ~25 événements : + PostToolUseFailure, PermissionRequest, PermissionDenied, SessionStart, SessionEnd, TaskCreated, TaskCompleted, SubagentStart, SubagentStop, Notification, PreCompact, PostCompact, FileChanged, CwdChanged, etc. | Pas nécessairement à exhaustifier, mais mentionner "et une vingtaine d'autres événements" avec lien. |

---

## 05-mcp-et-skills/01-mcp.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| MCP = protocole ouvert standardisé par Anthropic, basé sur JSON-RPC | ✅ | modelcontextprotocol.io (inaccessible directement mais confirmé par multiples sources tierces + docs Claude Code) | Aucune. |
| Primitives : Tools, Resources, Prompts | ✅ | spec MCP standard | Aucune. |
| Exemple de serveur `@modelcontextprotocol/server-filesystem` | ✅ | package publié | Aucune. |
| Config Claude Code `mcpServers` avec `command`/`args` | ✅ | conforme à la spec `.mcp.json` | Aucune. |
| ❌ **"SDK en Python et TypeScript"** | ❌ | WebSearch — les SDKs officiels actuels incluent aussi Java, Kotlin (avec JetBrains), C# (avec Microsoft), Go (avec Google), Ruby (avec Shopify), Swift. | Remplacer par : "SDKs officiels en Python, TypeScript, Java, Kotlin, C#, Go, Ruby, Swift." (À revérifier directement sur modelcontextprotocol.io/docs/sdk avant modification.) |
| "serveur MCP minimal fait moins de 50 lignes" | ⚠️ | plausible mais non vérifié par source officielle | Soit concrétiser avec un lien vers un hello-world, soit assouplir ("quelques dizaines de lignes"). |

---

## 05-mcp-et-skills/02-skills.mdx

| Affirmation actuelle | Statut | Source vérifiée | Correction suggérée |
|---|---|---|---|
| Skill = dossier avec `SKILL.md` + scripts + assets | ✅ | code.claude.com/docs/en/skills | Aucune. |
| Frontmatter avec `name` + `description` | ✅ | idem | Aucune. |
| "Claude charge la skill à la demande" | ✅ | idem (progressive disclosure) | Aucune. |
| Skills locales possibles dans Claude Code / skills managées possibles dans Claude.ai + API | ⚠️ | code.claude.com + platform.claude.com — Skills sont désormais disponibles aussi côté API Messages (via beta header), mais la distribution exacte (locale vs managée, par surface) mérite vérification. | Revérifier avant modification ; la matrice `Comparison` est simplifiée. |
| **Typo ligne 11 : "packageet"** | ❌ (typo) | — | Corriger en "package". |
| "Skill locale" vs "Skill managée" | ⚠️ | Terminologie informelle | Aligner sur terminologie officielle Anthropic (à vérifier). |

---

## Synthèse priorisée

**Correction prioritaire (impact utilisateur direct)**
1. `04-claude-code/01-introduction.mdx` — commande d'installation npm obsolète ❌
2. `02-claude-ai/02-artifacts.mdx` — persistance `window.storage` absente + callout "Limites" trompeur ❌
3. `05-mcp-et-skills/01-mcp.mdx` — liste des SDKs MCP incomplète ❌
4. `05-mcp-et-skills/02-skills.mdx` — typo "packageet"

**À compléter / nuancer (utile mais non bloquant)**
5. `03-api/01-premiers-pas.mdx` — "diviser par 10" imprécis (c'est sur la portion cachée)
6. `03-api/02-prompt-caching.mdx` — ajouter les coefficients d'écriture (1.25× / 2×)
7. `04-claude-code/02-slash-commands-et-hooks.mdx` — élargir la liste des événements hook + settings.local.json
8. `01-introduction/02-modeles-disponibles.mdx` — nuancer la reco "commencez par Sonnet"

**À revérifier avant modification**
9. Liste SDK API (`03-api/01-premiers-pas.mdx`) contre platform.claude.com/docs/en/sdks
10. Matrice Skills Claude Code / Claude.ai / API (`05-mcp-et-skills/02-skills.mdx`)
11. Signature exacte de `window.storage` + limite par valeur (audit précédent) avant de rédiger le snippet Artifacts
