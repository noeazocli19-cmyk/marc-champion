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

## Contenus et administration

- Le portfolio garde son design et ajoute les rubriques Vidéos, Blog, Actualités
  et Événements. Les publications, likes, commentaires modérés et événements
  analytiques sont stockés dans PostgreSQL via Prisma.
- Configure `ADMIN_PASSWORD` (12 caractères minimum) et `AUTH_SECRET` (32
  caractères minimum) dans `.env` et dans les variables d'environnement de
  l'hébergeur. `AUTH_SECRET` doit être généré aléatoirement et gardé secret.
- Pour générer un secret sous Windows, exécute `node -e
  "console.log(require('crypto').randomBytes(32).toString('base64url'))"`,
  puis copie sa sortie dans `AUTH_SECRET` de `.env`. Choisis un mot de passe
  administrateur distinct et ne publie jamais ces valeurs.
- Applique le nouveau schéma à la base avec `pnpm db:push`, puis lance le site
  et ouvre `/admin`. Le dashboard et ses API vérifient une session signée,
  stockée dans un cookie HTTP-only.
- Les statistiques sont dérivées des événements enregistrés : visites de page,
  lectures visibles de contenu, démarrages vidéo, visionnages d'au moins
  30 secondes, likes et commentaires. Les visiteurs sont comptés avec un
  identifiant aléatoire conservé dans un cookie, sans nom ni adresse IP.
- La suppression d'un contenu est logique : il n'est plus public et ses mesures
  historiques restent accessibles dans les statistiques.
- Les visiteurs peuvent aimer un contenu une seule fois par navigateur et les
  commentaires sont soumis à approbation. La modération est accessible dans le
  dashboard.
- Les fichiers image et vidéo ne sont pas stockés dans le navigateur ou sur le
  disque éphémère du serveur : ils sont importés dans un Vercel Blob Store.

### Importer des images et vidéos depuis le dashboard

1. Dans Vercel, ouvre le projet, va dans **Storage → Create Database/Store → Blob**
   et crée un store **Public** connecté aux environnements Production et Preview.
2. Si Vercel signale qu'une variable `BLOB_STORE_ID` existe déjà, donne au
   préfixe personnalisé la valeur `MARC_BLOB`, puis coche l'option du jeton
   lecture-écriture. Le site accepte le nom généré
   `MARC_BLOB_READ_WRITE_TOKEN` ainsi que le nom standard
   `BLOB_READ_WRITE_TOKEN`. Pour les imports locaux, configure aussi le jeton
   correspondant dans `.env.local`.
3. Redéploie l'application. Dans `/admin`, sélectionne une image de couverture
   pour un blog, une actualité ou un événement, ou une vidéo et sa miniature.
   Les vidéos jusqu'à 500 Mo sont envoyées directement du navigateur vers Blob.
4. Les images sont limitées à 12 Mo. Les types acceptés sont JPG, PNG, WebP et
   AVIF ; les vidéos acceptées sont MP4, WebM et MOV.

Dans l'onglet Blogs, le formulaire propose trois brouillons en français
(éducation, musique, organisation d'événements). Choisis-en un, adapte le texte,
ajoute une image de couverture puis enregistre-le comme brouillon ou publie-le.

Le dashboard gère la création, la modification, la publication et la suppression
des vidéos, blogs, actualités et événements. Les espaces Projets, Galerie photos
et Paramètres restent à relier à leurs propres données avant d'y effectuer des
modifications.
