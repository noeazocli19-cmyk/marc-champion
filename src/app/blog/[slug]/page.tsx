import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { ArticleActions } from "@/components/portfolio/article-actions";

export const dynamic = "force-dynamic";

export default async function BlogArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await db.content.findFirst({
    where: { slug, type: "BLOG", published: true, deletedAt: null },
    include: { _count: { select: { likes: true } } },
  });
  if (!article) notFound();

  return (
    <main className="min-h-screen bg-background pb-20 pt-28">
      <article className="container-x max-w-4xl">
        <a href="/#blog" className="mb-8 inline-block text-sm text-muted-foreground hover:text-signal">← Retour au blog</a>
        {article.thumbnailUrl && <img src={article.thumbnailUrl} alt="" className="mb-10 max-h-[28rem] w-full rounded-3xl object-cover" />}
        <div className="mx-auto max-w-3xl">
          <div className="mb-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
            {article.category && <span className="text-signal">{article.category}</span>}
            <time dateTime={article.publishedAt?.toISOString()}>{article.publishedAt?.toLocaleDateString("fr-FR")}</time>
            <span>Par {article.author}</span>
          </div>
          <h1 className="mb-6 font-brand text-4xl font-bold leading-tight md:text-6xl">{article.title}</h1>
          <p className="mb-10 border-l-2 border-signal pl-5 text-lg leading-8 text-muted-foreground">{article.description}</p>
          <div className="mb-12 space-y-5 text-base leading-8">
            {(article.body ?? "").split(/\n{2,}/).filter(Boolean).map((paragraph, index) => <p key={index} className="whitespace-pre-line">{paragraph}</p>)}
          </div>
          <ArticleActions contentId={article.id} title={article.title} initialLikes={article._count.likes} />
        </div>
      </article>
    </main>
  );
}
