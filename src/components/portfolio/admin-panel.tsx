"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BarChart3, CalendarDays, FileText, Image, LogOut, MessageSquare, Newspaper, Play, Settings, Users, BriefcaseBusiness, LayoutDashboard } from "lucide-react";

type Kind = "VIDEO" | "BLOG" | "NEWS" | "EVENT";
type Item = {
  id: string; slug: string; type: Kind; title: string; description: string;
  body: string | null; category: string | null; mediaUrl: string | null;
  thumbnailUrl: string | null; location: string | null; startsAt: string | null;
  published: boolean; publishedAt: string | null; deletedAt: string | null;
};
type Comment = {
  id: string; name: string; message: string; status: "PENDING" | "APPROVED" | "HIDDEN";
  createdAt: string; content: { title: string; type: Kind };
};
type Stats = {
  totals: Record<string, number>;
  series: { date: string; views: number; videoStarts: number }[];
  videos: { id: string; title: string; likes: number; starts: number; significantViews: number }[];
};

const kinds: { type: Kind; label: string; icon: typeof Play }[] = [
  { type: "VIDEO", label: "Vidéos", icon: Play },
  { type: "BLOG", label: "Blogs", icon: FileText },
  { type: "NEWS", label: "Actualités", icon: Newspaper },
  { type: "EVENT", label: "Événements", icon: CalendarDays },
];
const nav = [
  { id: "overview", label: "Vue d’ensemble", icon: LayoutDashboard },
  { id: "stats", label: "Statistiques", icon: BarChart3 },
  { id: "visitors", label: "Visiteurs", icon: Users },
  ...kinds.map(({ type, label, icon }) => ({ id: type, label, icon })),
  { id: "projects", label: "Projets", icon: BriefcaseBusiness },
  { id: "gallery", label: "Galerie photos", icon: Image },
  { id: "comments", label: "Commentaires", icon: MessageSquare },
  { id: "settings", label: "Paramètres", icon: Settings },
];
const blank = (type: Kind): Omit<Item, "id" | "slug"> => ({
  type, title: "", description: "", body: "", category: "", mediaUrl: "",
  thumbnailUrl: "", location: "", startsAt: "", published: false, publishedAt: null,
  deletedAt: null,
});

export function AdminPanel({ authenticated }: { authenticated: boolean }) {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(authenticated);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [active, setActive] = useState("overview");
  const [items, setItems] = useState<Item[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [period, setPeriod] = useState("week");
  const [editing, setEditing] = useState<Item | null>(null);
  const [form, setForm] = useState<Omit<Item, "id" | "slug">>(blank("VIDEO"));
  const [saving, setSaving] = useState(false);

  async function load() {
    const [contentRes, statsRes, commentsRes] = await Promise.all([
      fetch("/api/content", { cache: "no-store" }),
      fetch(`/api/admin/stats?period=${period}`, { cache: "no-store" }),
      fetch("/api/admin/comments", { cache: "no-store" }),
    ]);
    if ([contentRes, statsRes, commentsRes].some((response) => response.status === 401)) {
      setLoggedIn(false);
      return;
    }
    const contentData = await contentRes.json();
    const statsData = await statsRes.json();
    const commentData = await commentsRes.json();
    if (!contentRes.ok || !statsRes.ok || !commentsRes.ok) {
      throw new Error(contentData.error ?? statsData.error ?? commentData.error ?? "Chargement impossible.");
    }
    setItems(contentData.items);
    setStats(statsData);
    setComments(commentData.comments);
  }

  useEffect(() => {
    if (!loggedIn) return;
    let active = true;
    Promise.all([
      fetch("/api/content", { cache: "no-store" }),
      fetch(`/api/admin/stats?period=${period}`, { cache: "no-store" }),
      fetch("/api/admin/comments", { cache: "no-store" }),
    ]).then(async ([contentRes, statsRes, commentsRes]) => {
      if ([contentRes, statsRes, commentsRes].some((response) => response.status === 401)) {
        if (active) setLoggedIn(false);
        return;
      }
      const [contentData, statsData, commentData] = await Promise.all([
        contentRes.json(), statsRes.json(), commentsRes.json(),
      ]);
      if (!contentRes.ok || !statsRes.ok || !commentsRes.ok) {
        throw new Error(contentData.error ?? statsData.error ?? commentData.error ?? "Chargement impossible.");
      }
      if (active) {
        setItems(contentData.items);
        setStats(statsData);
        setComments(commentData.comments);
      }
    }).catch((e) => {
      if (active) setError(e instanceof Error ? e.message : "Chargement impossible.");
    });
    return () => { active = false; };
  }, [loggedIn, period]);

  async function login(event: FormEvent) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/admin/session", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }),
    });
    const data = await response.json();
    if (!response.ok) return setError(data.error ?? "Connexion impossible.");
    setLoggedIn(true);
    setPassword("");
    router.refresh();
  }

  async function logout() {
    await fetch("/api/admin/session", { method: "DELETE" });
    setLoggedIn(false);
    router.refresh();
  }

  function startCreate(type: Kind) {
    setEditing(null);
    setForm(blank(type));
  }

  function startEdit(item: Item) {
    setEditing(item);
    setForm({
      type: item.type, title: item.title, description: item.description, body: item.body ?? "",
      category: item.category ?? "", mediaUrl: item.mediaUrl ?? "",
      thumbnailUrl: item.thumbnailUrl ?? "", location: item.location ?? "",
      startsAt: item.startsAt ? new Date(item.startsAt).toISOString().slice(0, 16) : "",
      published: item.published, publishedAt: item.publishedAt, deletedAt: item.deletedAt,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch("/api/content", {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          id: editing?.id,
          body: form.body || null,
          category: form.category || null,
          mediaUrl: form.mediaUrl || null,
          thumbnailUrl: form.thumbnailUrl || null,
          location: form.location || null,
          startsAt: form.startsAt ? new Date(form.startsAt).toISOString() : null,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Enregistrement impossible.");
      setEditing(null);
      setForm(blank(form.type));
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Enregistrement impossible.");
    } finally {
      setSaving(false);
    }
  }

  async function remove(item: Item) {
    if (!window.confirm(`Supprimer « ${item.title} » ? Les commentaires associés seront également supprimés.`)) return;
    const response = await fetch(`/api/content?id=${encodeURIComponent(item.id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) return setError(data.error ?? "Suppression impossible.");
    await load();
  }

  async function moderate(comment: Comment, status?: Comment["status"]) {
    const response = status
      ? await fetch("/api/admin/comments", {
          method: "PATCH", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: comment.id, status }),
        })
      : await fetch(`/api/admin/comments?id=${encodeURIComponent(comment.id)}`, { method: "DELETE" });
    const data = await response.json();
    if (!response.ok) return setError(data.error ?? "Action impossible.");
    await load();
  }

  const currentItems = useMemo(() => items.filter((item) => item.type === active), [items, active]);

  if (!loggedIn) return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <form onSubmit={login} className="w-full max-w-md space-y-6 rounded-3xl border border-border bg-card p-8 shadow-2xl">
        <a href="/" className="text-sm text-muted-foreground hover:text-signal">← Retour au portfolio</a>
        <div><p className="mb-2 text-sm uppercase tracking-[0.2em] text-signal">Espace privé</p><h1 className="font-brand text-3xl font-bold">Administration</h1></div>
        <label className="block space-y-2 text-sm font-medium">Mot de passe administrateur
          <input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-border bg-background px-4 py-3" />
        </label>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <button className="w-full rounded-full bg-signal px-5 py-3 font-semibold text-white">Se connecter</button>
        <p className="text-xs leading-5 text-muted-foreground">Configurez ADMIN_PASSWORD et AUTH_SECRET sur le serveur pour activer l’accès.</p>
      </form>
    </main>
  );

  const totals = stats?.totals ?? {};
  const cards = [
    ["Visites / sessions", totals.totalVisitors ?? 0],
    ["Visiteurs uniques", totals.visitors ?? 0],
    ["Pages consultées", totals.pageViews ?? 0],
    ["Démarrages vidéo", totals.videoStarts ?? 0],
    ["Vues vidéo significatives", totals.significantVideoViews ?? 0],
    ["Likes vidéo", totals.videoLikes ?? 0],
    ["Commentaires", totals.comments ?? 0],
    ["Lectures d’articles", totals.blogReads ?? 0],
    ["Likes d’articles", totals.blogLikes ?? 0],
    ["Consultations d’événements", totals.eventViews ?? 0],
    ["Partages", totals.shares ?? 0],
  ];

  return (
    <div className="min-h-screen bg-background lg:flex">
      <aside className="border-b border-border bg-card p-4 lg:fixed lg:inset-y-0 lg:flex lg:w-64 lg:flex-col lg:border-b-0 lg:border-r">
        <a href="/" className="mb-5 block px-3 font-brand text-lg font-bold">MARC <span className="text-signal">ADMIN</span></a>
        <nav className="flex gap-2 overflow-x-auto lg:flex-1 lg:flex-col lg:overflow-y-auto">
          {nav.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => { setActive(id); if (["VIDEO", "BLOG", "NEWS", "EVENT"].includes(id)) startCreate(id as Kind); }} className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${active === id ? "bg-signal text-white" : "text-muted-foreground hover:bg-secondary"}`}>
              <Icon size={17} />{label}
            </button>
          ))}
        </nav>
        <button onClick={() => void logout()} className="mt-4 hidden items-center gap-3 rounded-xl px-3 py-3 text-sm text-muted-foreground hover:bg-secondary lg:flex"><LogOut size={17} />Déconnexion</button>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-8 lg:ml-64">
        <header className="mb-8 flex items-center justify-between gap-4">
          <div><p className="text-sm text-muted-foreground">Portfolio · Administration</p><h1 className="font-brand text-2xl font-bold md:text-3xl">{nav.find((item) => item.id === active)?.label ?? "Administration"}</h1></div>
          <button onClick={() => void logout()} className="rounded-full border border-border p-3 text-muted-foreground lg:hidden" aria-label="Déconnexion"><LogOut size={18} /></button>
        </header>
        {error && <p role="alert" className="mb-5 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">{error}</p>}
        {(active === "overview" || active === "stats" || active === "visitors") && (
          <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
              <div><h2 className="font-semibold">Activité mesurée</h2><p className="text-sm text-muted-foreground">Données réellement enregistrées, visiteurs anonymisés.</p></div>
              <select value={period} onChange={(e) => setPeriod(e.target.value)} className="rounded-lg border border-border bg-background px-3 py-2 text-sm">
                <option value="today">Aujourd’hui</option><option value="week">Cette semaine</option><option value="month">Ce mois</option><option value="year">Cette année</option><option value="all">Toutes les périodes</option>
              </select>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(([label, value]) => <div key={label} className="rounded-2xl border border-border bg-card p-5"><p className="text-sm text-muted-foreground">{label}</p><p className="mt-3 font-brand text-3xl font-bold">{value}</p></div>)}
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="mb-5 font-semibold">Pages consultées & démarrages vidéo</h2>
              {!stats?.series.length ? <p className="text-sm text-muted-foreground">Aucun événement enregistré sur cette période.</p> : (
                <div className="flex h-48 items-end gap-2 overflow-x-auto">
                  {stats.series.slice(-30).map((point) => {
                    const max = Math.max(1, ...stats.series.map((s) => Math.max(s.views, s.videoStarts)));
                    return <div key={point.date} title={`${point.date}: ${point.views} pages, ${point.videoStarts} lectures`} className="flex h-full min-w-5 flex-1 items-end justify-center gap-1">
                      <div className="w-2 rounded-t bg-signal" style={{ height: `${Math.max(3, point.views / max * 100)}%` }} />
                      <div className="w-2 rounded-t bg-orange-300" style={{ height: `${Math.max(3, point.videoStarts / max * 100)}%` }} />
                    </div>;
                  })}
                </div>
              )}
              <p className="mt-3 text-xs text-muted-foreground"><span className="text-signal">■</span> Pages · <span className="text-orange-300">■</span> Démarrages vidéo</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="mb-4 font-semibold">Statistiques des vidéos</h2>
              {stats?.videos.length ? stats.videos.map((video) => <div key={video.id} className="flex flex-wrap justify-between gap-2 border-t border-border py-3 text-sm"><strong>{video.title}</strong><span>{video.starts} démarrages · {video.significantViews} vues significatives · {video.likes} likes</span></div>) : <p className="text-sm text-muted-foreground">Aucune vidéo publiée.</p>}
            </div>
          </section>
        )}
        {kinds.some(({ type }) => type === active) && (
          <section className="grid gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(320px,0.7fr)]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-semibold">Publications ({currentItems.length})</h2><button onClick={() => startCreate(active as Kind)} className="rounded-full bg-signal px-4 py-2 text-sm font-semibold text-white">+ Ajouter</button></div>
              {currentItems.map((item) => <article key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-4">
                <div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-xs text-muted-foreground">{item.deletedAt ? "Supprimé (statistiques conservées)" : item.published ? "Publié" : "Brouillon"} · {item.category ?? item.type}</p></div>
                <div className="flex gap-2">{!item.deletedAt && <button onClick={() => startEdit(item)} className="rounded-lg border border-border px-3 py-2 text-sm">Modifier</button>}{!item.deletedAt && <button onClick={() => void remove(item)} className="rounded-lg border border-destructive/40 px-3 py-2 text-sm text-destructive">Supprimer</button>}</div>
              </article>)}
              {!currentItems.length && <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">Aucun contenu ici pour le moment.</p>}
            </div>
            <form onSubmit={save} className="h-fit space-y-4 rounded-2xl border border-border bg-card p-5">
              <h2 className="font-semibold">{editing ? "Modifier la publication" : "Nouvelle publication"}</h2>
              <label className="block space-y-1 text-sm">Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as Kind })} className="w-full rounded-lg border border-border bg-background p-2">{kinds.map((kind) => <option key={kind.type} value={kind.type}>{kind.label}</option>)}</select></label>
              <label className="block space-y-1 text-sm">Titre<input required minLength={2} maxLength={160} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" /></label>
              <label className="block space-y-1 text-sm">Description<textarea required maxLength={5000} rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" /></label>
              {form.type !== "VIDEO" && <label className="block space-y-1 text-sm">Contenu complet<textarea maxLength={50000} rows={6} value={form.body ?? ""} onChange={(e) => setForm({ ...form, body: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" placeholder="Texte, paragraphes, listes…" /></label>}
              <label className="block space-y-1 text-sm">Catégorie<input maxLength={80} value={form.category ?? ""} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" /></label>
              <label className="block space-y-1 text-sm">{form.type === "VIDEO" ? "URL vidéo" : form.type === "EVENT" ? "Lien inscription (facultatif)" : "URL média"}<input type="url" value={form.mediaUrl ?? ""} onChange={(e) => setForm({ ...form, mediaUrl: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" placeholder="https://…" /></label>
              <label className="block space-y-1 text-sm">{form.type === "VIDEO" ? "URL miniature" : "URL image de couverture"}<input type="url" value={form.thumbnailUrl ?? ""} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" placeholder="https://…" /></label>
              {form.type === "EVENT" && <>
                <label className="block space-y-1 text-sm">Date et heure<input type="datetime-local" value={form.startsAt ?? ""} onChange={(e) => setForm({ ...form, startsAt: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" /></label>
                <label className="block space-y-1 text-sm">Lieu<input maxLength={240} value={form.location ?? ""} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full rounded-lg border border-border bg-background p-2" /></label>
              </>}
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} />Publier immédiatement</label>
              <div className="flex gap-2"><button disabled={saving} className="flex-1 rounded-full bg-signal px-4 py-2.5 font-semibold text-white disabled:opacity-50">{saving ? "Enregistrement…" : editing ? "Enregistrer" : "Créer"}</button>{editing && <button type="button" onClick={() => { setEditing(null); setForm(blank(active as Kind)); }} className="rounded-full border border-border px-4">Annuler</button>}</div>
              <p className="text-xs text-muted-foreground">Les fichiers doivent être hébergés sur une URL durable (YouTube, Vimeo ou stockage média externe).</p>
            </form>
          </section>
        )}
        {active === "comments" && <section className="space-y-4">
          <p className="text-sm text-muted-foreground">Les commentaires publics restent en attente jusqu’à leur approbation.</p>
          {comments.map((comment) => <article key={comment.id} className="space-y-3 rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap justify-between gap-3"><div><strong>{comment.name}</strong><span className="ml-2 text-xs text-muted-foreground">· {comment.content.title} · {comment.content.type}</span></div><span className="text-xs text-muted-foreground">{comment.status} · {new Date(comment.createdAt).toLocaleDateString("fr-FR")}</span></div>
            <p className="text-sm">{comment.message}</p>
            <div className="flex flex-wrap gap-2">{(["APPROVED", "PENDING", "HIDDEN"] as const).map((status) => <button key={status} onClick={() => void moderate(comment, status)} className="rounded-lg border border-border px-3 py-1.5 text-xs">{status === "APPROVED" ? "Approuver" : status === "HIDDEN" ? "Masquer" : "En attente"}</button>)}<button onClick={() => { if (window.confirm("Supprimer ce commentaire ?")) void moderate(comment); }} className="rounded-lg border border-destructive/40 px-3 py-1.5 text-xs text-destructive">Supprimer</button></div>
          </article>)}
          {!comments.length && <p className="rounded-xl border border-border p-5 text-sm text-muted-foreground">Aucun commentaire reçu.</p>}
        </section>}
        {(active === "projects" || active === "gallery" || active === "settings") && <section className="rounded-2xl border border-border bg-card p-6"><h2 className="font-semibold">{nav.find((item) => item.id === active)?.label}</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Cette partie du portfolio reste gérée dans les fichiers actuels. Aucune modification n’est enregistrée ici pour ne pas afficher de commandes inopérantes.</p></section>}
      </main>
    </div>
  );
}
