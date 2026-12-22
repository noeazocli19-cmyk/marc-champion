"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Eye, Heart, MessageCircle, Share2, Play } from "lucide-react";

type ContentItem = {
  id: string;
  slug: string;
  type: "VIDEO" | "BLOG" | "NEWS" | "EVENT";
  title: string;
  description: string;
  body: string | null;
  category: string | null;
  mediaUrl: string | null;
  thumbnailUrl: string | null;
  location: string | null;
  startsAt: string | null;
  publishedAt: string | null;
  _count: { likes: number; comments: number };
};
type CommentItem = { id: string; contentId: string; name: string; message: string };

const groups = [
  { type: "VIDEO", title: "Mes vidéos", id: "videos" },
  { type: "BLOG", title: "Blog", id: "blog" },
  { type: "NEWS", title: "Actualités", id: "actualites" },
  { type: "EVENT", title: "Événements", id: "evenements" },
] as const;

async function track(type: string, contentId?: string) {
  try {
    let eventId: string | undefined;
    if (type === "VISIT_SESSION" || type === "PAGE_VIEW" || type === "CONTENT_VIEW") {
      const key = `tracked:${type}:${contentId ?? "home"}`;
      eventId = sessionStorage.getItem(key) ?? crypto.randomUUID();
      sessionStorage.setItem(key, eventId);
      if (sessionStorage.getItem(`sent:${key}`)) return;
      sessionStorage.setItem(`sent:${key}`, "1");
    }
    await fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, contentId, eventId }),
    });
  } catch {
    // Analytics are best-effort; browsing must continue if tracking is unavailable.
  }
}

export function ContentHub() {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [error, setError] = useState("");

  async function refresh() {
    try {
      const response = await fetch("/api/content", { cache: "no-store" });
      if (!response.ok) throw new Error("Chargement indisponible.");
      const data = await response.json();
      setItems(data.items);
      setComments(data.comments);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Impossible de charger le contenu.");
    }
  }

  useEffect(() => {
    let active = true;
    fetch("/api/content", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Chargement indisponible.")))
      .then((data) => {
        if (active) {
          setItems(data.items);
          setComments(data.comments);
        }
      })
      .catch((e) => {
        if (active) setError(e instanceof Error ? e.message : "Impossible de charger le contenu.");
      });
    void track("VISIT_SESSION");
    void track("PAGE_VIEW");
    return () => { active = false; };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target as HTMLElement;
        observer.unobserve(element);
        const contentId = element.dataset.contentId;
        if (contentId && element.dataset.contentType !== "VIDEO") {
          void track("CONTENT_VIEW", contentId);
        }
      }
    }, { threshold: 0.35 });
    document.querySelectorAll<HTMLElement>("[data-content-id]").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [items]);

  async function like(id: string) {
    const response = await fetch("/api/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like", contentId: id }),
    });
    const data = await response.json();
    if (!response.ok) return window.alert(data.error ?? "Like impossible.");
    setItems((prev) => prev.map((item) => item.id === id
      ? { ...item, _count: { ...item._count, likes: data.likes } }
      : item));
  }

  async function comment(event: React.FormEvent<HTMLFormElement>, item: ContentItem) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const response = await fetch("/api/interactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "comment",
        contentId: item.id,
        name: formData.get("name"),
        message: formData.get("message"),
      }),
    });
    const data = await response.json();
    if (!response.ok) return window.alert(data.error ?? "Commentaire impossible.");
    form.reset();
    window.alert(data.message);
    await refresh();
  }

  async function share(item: ContentItem) {
    const url = `${window.location.origin}${item.type === "BLOG" ? `/blog/${item.slug}` : `/#${groups.find((g) => g.type === item.type)?.id}`}`;
    try {
      if (navigator.share) await navigator.share({ title: item.title, url });
      else {
        await navigator.clipboard.writeText(url);
        window.alert("Lien copié.");
      }
      await track("SHARE", item.id);
    } catch {
      // The visitor may dismiss the native share dialog.
    }
  }

  return (
    <div className="container-x space-y-20">
      {groups.map((group) => {
        const content = items.filter((item) => item.type === group.type);
        return (
          <section id={group.id} key={group.id} className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-signal">Marc NOUGBOAKIN</p>
                <h2 className="font-brand text-3xl font-bold md:text-4xl">{group.title}</h2>
              </div>
              <span className="text-sm text-muted-foreground">{content.length} publication{content.length === 1 ? "" : "s"}</span>
            </div>
            {content.length === 0 ? (
              <p className="rounded-2xl border border-border bg-card/60 p-6 text-muted-foreground">
                {group.type === "VIDEO" ? "Les vidéos seront bientôt disponibles." : "Aucune publication pour le moment."}
              </p>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {content.map((item) => (
                  <article key={item.id} data-content-id={item.id} data-content-type={item.type} className="overflow-hidden rounded-2xl border border-border bg-card">
                    {item.type === "VIDEO" && item.mediaUrl ? (
                      <video
                        controls
                        playsInline
                        preload="metadata"
                        poster={item.thumbnailUrl ?? undefined}
                        className="aspect-video w-full bg-black object-cover"
                        onPlay={() => void track("VIDEO_START", item.id)}
                        onTimeUpdate={(event) => {
                          const video = event.currentTarget;
                          if (video.currentTime >= 30 && !video.dataset.significant) {
                            video.dataset.significant = "1";
                            void track("VIDEO_SIGNIFICANT", item.id);
                          }
                        }}
                      >
                        <source src={item.mediaUrl} />
                        Votre navigateur ne prend pas en charge la lecture vidéo.
                      </video>
                    ) : item.thumbnailUrl || item.mediaUrl ? (
                      <img src={item.thumbnailUrl ?? item.mediaUrl ?? ""} alt="" className="aspect-video w-full object-cover" loading="lazy" />
                    ) : null}
                    <div className="space-y-4 p-5">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {item.category && <span className="rounded-full bg-secondary px-3 py-1">{item.category}</span>}
                        {item.publishedAt && <span>{new Date(item.publishedAt).toLocaleDateString("fr-FR")}</span>}
                      </div>
                      <h3 className="font-brand text-xl font-semibold">{item.title}</h3>
                      <p className="whitespace-pre-line text-sm leading-6 text-muted-foreground">{item.description}</p>
                      {item.body && item.type !== "VIDEO" && (
                        item.type === "BLOG"
                          ? <a href={`/blog/${item.slug}`} onClick={() => void track("CONTENT_VIEW", item.id)} className="inline-flex items-center gap-2 text-sm font-semibold text-signal hover:underline">Lire l’article <Eye size={16} /></a>
                          : <details className="text-sm"><summary className="cursor-pointer font-semibold text-signal">En savoir plus</summary><p className="mt-3 whitespace-pre-line leading-6 text-muted-foreground">{item.body}</p></details>
                      )}
                      {item.type === "EVENT" && (
                        <div className="space-y-2 text-sm text-muted-foreground">
                          {item.startsAt && <p className="flex items-center gap-2"><CalendarDays size={16} />{new Date(item.startsAt).toLocaleString("fr-FR")}</p>}
                          {item.location && <p>{item.location}</p>}
                          {item.mediaUrl && <a className="text-signal underline" href={item.mediaUrl} target="_blank" rel="noreferrer">Informations / inscription</a>}
                        </div>
                      )}
                      <div className="flex items-center gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
                        <button onClick={() => void like(item.id)} className="inline-flex items-center gap-1.5 hover:text-signal"><Heart size={16} />{item._count.likes}</button>
                        <span className="inline-flex items-center gap-1.5"><MessageCircle size={16} />{comments.filter((c) => c.contentId === item.id).length}</span>
                        <button onClick={() => void share(item)} className="ml-auto inline-flex items-center gap-1.5 hover:text-signal"><Share2 size={16} />Partager</button>
                      </div>
                      {item.type === "VIDEO" && !item.mediaUrl && <p className="text-xs text-muted-foreground"><Play size={14} className="mr-1 inline" />Lecture à venir</p>}
                      <div className="space-y-3">
                        {comments.filter((c) => c.contentId === item.id).map((entry) => (
                          <div key={entry.id} className="rounded-lg bg-secondary/60 p-3 text-sm">
                            <strong>{entry.name}</strong><p className="mt-1 text-muted-foreground">{entry.message}</p>
                          </div>
                        ))}
                        <form onSubmit={(event) => void comment(event, item)} className="space-y-2">
                          <input name="name" required minLength={2} maxLength={80} placeholder="Votre nom" className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                          <div className="flex gap-2">
                            <input name="message" required minLength={2} maxLength={1500} placeholder="Laisser un commentaire…" className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm" />
                            <button className="rounded-lg bg-signal px-3 py-2 text-sm font-semibold text-white">Envoyer</button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        );
      })}
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
    </div>
  );
}
