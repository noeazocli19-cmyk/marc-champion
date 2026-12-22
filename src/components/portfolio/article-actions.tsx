"use client";

import { FormEvent, useEffect, useState } from "react";
import { Heart, MessageCircle, Share2 } from "lucide-react";

type ArticleComment = { id: string; contentId: string; name: string; message: string };

export function ArticleActions({ contentId, title, initialLikes }: {
  contentId: string; title: string; initialLikes: number;
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [comments, setComments] = useState<ArticleComment[]>([]);
  const [notice, setNotice] = useState("");

  async function loadComments() {
    const response = await fetch("/api/content?type=BLOG", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    setComments(data.comments.filter((comment: ArticleComment) => comment.contentId === contentId));
  }

  useEffect(() => {
    let active = true;
    fetch("/api/content?type=BLOG", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : Promise.reject(new Error("Chargement impossible.")))
      .then((data) => {
        if (active) setComments(data.comments.filter((comment: ArticleComment) => comment.contentId === contentId));
      })
      .catch(() => {
        if (active) setNotice("Les commentaires sont momentanément indisponibles.");
      });
    const key = `tracked:CONTENT_VIEW:${contentId}`;
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, "1");
      void fetch("/api/analytics", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "CONTENT_VIEW", contentId }),
      });
    }
    return () => { active = false; };
  }, [contentId]);

  async function toggleLike() {
    const response = await fetch("/api/interactions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "like", contentId }),
    });
    const data = await response.json();
    if (response.ok) setLikes(data.likes);
    else setNotice(data.error ?? "Like impossible.");
  }

  async function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const response = await fetch("/api/interactions", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "comment", contentId, name: values.get("name"), message: values.get("message") }),
    });
    const data = await response.json();
    setNotice(data.message ?? data.error ?? "");
    if (response.ok) {
      form.reset();
      await loadComments();
    }
  }

  async function share() {
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        setNotice("Lien copié.");
      }
      await fetch("/api/analytics", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "SHARE", contentId }),
      });
    } catch { /* The visitor can dismiss native share. */ }
  }

  return (
    <div className="space-y-8 border-t border-border pt-6">
      <div className="flex items-center gap-5">
        <button onClick={() => void toggleLike()} className="inline-flex items-center gap-2 text-sm hover:text-signal"><Heart size={18} />{likes} J’aime</button>
        <span className="inline-flex items-center gap-2 text-sm text-muted-foreground"><MessageCircle size={18} />{comments.length} commentaire{comments.length === 1 ? "" : "s"}</span>
        <button onClick={() => void share()} className="ml-auto inline-flex items-center gap-2 text-sm hover:text-signal"><Share2 size={18} />Partager</button>
      </div>
      <div className="space-y-3">{comments.map((comment) => <article key={comment.id} className="rounded-xl bg-secondary/60 p-4 text-sm"><strong>{comment.name}</strong><p className="mt-1 text-muted-foreground">{comment.message}</p></article>)}</div>
      <form onSubmit={(event) => void submitComment(event)} className="grid gap-3">
        <input required name="name" minLength={2} maxLength={80} placeholder="Votre nom" className="rounded-lg border border-border bg-background px-3 py-2" />
        <textarea required name="message" minLength={2} maxLength={1500} placeholder="Votre commentaire" rows={3} className="rounded-lg border border-border bg-background px-3 py-2" />
        <button className="w-fit rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-white">Envoyer pour modération</button>
      </form>
      {notice && <p role="status" className="text-sm text-muted-foreground">{notice}</p>}
    </div>
  );
}
