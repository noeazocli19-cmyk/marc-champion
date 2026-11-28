# Portfolio — Marc NOUGBOAKIN

Site portfolio professionnel de Marc NOUGBOAKIN : enseignant, musicien, maître de cérémonie, coordonnateur du Club des Champions et entrepreneur (Bénin).

> Contacts intégrés sur le site : **marcherochampion@gmail.com** · **WhatsApp +229 67 71 57 79** · **TikTok @chantre_marc_champion** · **Facebook marc.champion.792**

## Stack technique

- **Next.js 16** (App Router) + **React 19** + **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui** + **Framer Motion** + **Lucide Icons**
- **Prisma 6** + **PostgreSQL** (base **Neon**)
- **pnpm** comme gestionnaire de paquets

## Prérequis

- **Node.js 20+** — https://nodejs.org
- **pnpm** :
  ```bash
  corepack enable        # (pnpm est inclus avec Node)
  # ou : npm install -g pnpm
  ```
- Un compte **Neon** gratuit : https://neon.tech
- Un compte **GitHub** et **Vercel** (pour la mise en ligne)

## Installation locale

```bash
# 1. Entrer dans le dossier et installer les dépendances
#    (le client Prisma est généré automatiquement après l'installation)
cd portfolio-marc-nougboakin
pnpm install

# 2. Configurer la base de données Neon
#    - Crée un projet sur https://neon.tech
#    - Copie .env.example en .env :  cp .env.example .env
#    - Dans .env :
#        DATABASE_URL = la « Pooled connection » (nom d'hôte avec -pooler)
#        DIRECT_URL   = la « Direct connection » (sans -pooler)

# 3. Créer la table dans Neon
pnpm db:push

# 4. Lancer le site en développement
pnpm dev
# → http://localhost:3000
```

> **Remarque** : `pnpm db:push` fonctionne avec `DATABASE_URL` seule. La commande
> `pnpm db:migrate` (Prisma Migrate) nécessite en plus `DIRECT_URL` — décommente
> alors la ligne `directUrl` dans `prisma/schema.prisma`.

## Mise en ligne (GitHub + Vercel + Neon)

```bash
# 1. Créer le dépôt GitHub et pousser le code
git init
git add .
git commit -m "Portfolio Marc NOUGBOAKIN"
git branch -M main
git remote add origin https://github.com/<ton-compte>/portfolio-marc-nougboakin.git
git push -u origin main
```

2. **Neon** — garde ta base telle quelle (rien à changer).
3. **Vercel** — https://vercel.com → *Add New → Project* → importe le dépôt GitHub.
4. Dans **Settings → Environment Variables** de Vercel, ajoute :

   | Nom | Valeur |
   |---|---|
   | `DATABASE_URL` | Ta **Pooled connection** Neon (avec `-pooler`) |

   (laisse `DATABASE_URL` vide côté build si tu ne fais pas de migration en ligne —
   `db:push` se fait depuis ton PC).
5. Clique **Deploy**. À chaque `git push`, le site se redéploie tout seul.

Le formulaire de contact enregistrera alors les messages directement dans ta base Neon.

## Production locale

```bash
pnpm build
pnpm start
# → http://localhost:3000
```

## Personnalisation (tout est au même endroit)

| Quoi | Où |
|---|---|
| Textes, activités, parcours, compétences, témoignages, **contacts** (e-mail, WhatsApp, TikTok, Facebook) | `src/lib/data.ts` |
| Photos de Marc | `public/images/` |
| Couleurs du thème (accent orange `#FF4B1F`, fond `#0A0A0A`) | `src/app/globals.css` |
| Formulaire de contact (API) | `src/app/api/contact/route.ts` |
| Schéma base de données | `prisma/schema.prisma` |

## Notes

- Le formulaire de contact enregistre les messages dans la table `ContactMessage`
  de ta base Neon — visualise-les avec `pnpm prisma studio`.
- Les témoignages affichés (Noé, Marie France) sont modifiables dans `src/lib/data.ts`.
