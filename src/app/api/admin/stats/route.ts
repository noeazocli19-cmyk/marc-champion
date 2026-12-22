import { NextResponse } from "next/server";
import { subDays, startOfDay, startOfWeek, startOfMonth, startOfYear } from "date-fns";
import { hasAdminSession } from "@/lib/admin-auth";
import { db } from "@/lib/db";

export async function GET(request: Request) {
  if (!(await hasAdminSession())) {
    return NextResponse.json({ error: "Accès administrateur requis." }, { status: 401 });
  }
  const period = new URL(request.url).searchParams.get("period") ?? "week";
  const now = new Date();
  const starts: Record<string, Date | undefined> = {
    today: startOfDay(now),
    week: startOfWeek(now, { weekStartsOn: 1 }),
    month: startOfMonth(now),
    year: startOfYear(now),
    all: undefined,
  };
  const since = starts[period] ?? (period === "all" ? undefined : subDays(now, 6));
  const whereDate = since ? { gte: since } : undefined;
  try {
    const [events, likes, comments, content] = await Promise.all([
      db.analyticsEvent.findMany({
        where: whereDate ? { createdAt: whereDate } : {},
        select: { type: true, visitorId: true, contentId: true, createdAt: true },
      }),
      db.contentLike.findMany({
        where: whereDate ? { createdAt: whereDate } : {},
        select: { contentId: true, createdAt: true },
      }),
      db.comment.count({ where: whereDate ? { createdAt: whereDate } : {} }),
      db.content.findMany({
        select: { id: true, title: true, type: true, _count: { select: { likes: true } } },
      }),
    ]);
    const count = (type: string) => events.filter((event) => event.type === type).length;
    const uniqueVisitors = new Set(events.map((event) => event.visitorId)).size;
    const videoEvents = new Map<string, { starts: number; viewers: Set<string> }>();
    for (const event of events) {
      if (!event.contentId || !event.type.startsWith("VIDEO_")) continue;
      const current = videoEvents.get(event.contentId) ?? { starts: 0, viewers: new Set<string>() };
      if (event.type === "VIDEO_START") current.starts += 1;
      if (event.type === "VIDEO_SIGNIFICANT") current.viewers.add(event.visitorId);
      videoEvents.set(event.contentId, current);
    }
    const seriesMap = new Map<string, { views: number; videoStarts: number }>();
    for (const event of events) {
      const day = event.createdAt.toISOString().slice(0, 10);
      const current = seriesMap.get(day) ?? { views: 0, videoStarts: 0 };
      if (event.type === "PAGE_VIEW") current.views += 1;
      if (event.type === "VIDEO_START") current.videoStarts += 1;
      seriesMap.set(day, current);
    }
    const videos = content.filter((item) => item.type === "VIDEO");
    const blogs = new Set(content.filter((item) => item.type === "BLOG").map((item) => item.id));
    const eventsContent = new Set(content.filter((item) => item.type === "EVENT").map((item) => item.id));
    const byContent = videos.map((item) => ({
      id: item.id,
      title: item.title,
      likes: item._count.likes,
      starts: videoEvents.get(item.id)?.starts ?? 0,
      significantViews: videoEvents.get(item.id)?.viewers.size ?? 0,
    }));
    return NextResponse.json({
      period,
      totals: {
        totalVisitors: count("VISIT_SESSION"),
        visitors: uniqueVisitors,
        pageViews: count("PAGE_VIEW"),
        videoStarts: count("VIDEO_START"),
        significantVideoViews: count("VIDEO_SIGNIFICANT"),
        videoLikes: likes.filter((like) => videos.some((item) => item.id === like.contentId)).length,
        comments,
        blogReads: events.filter((event) => event.type === "CONTENT_VIEW" && event.contentId && blogs.has(event.contentId)).length,
        blogLikes: likes.filter((like) => blogs.has(like.contentId)).length,
        eventViews: events.filter((event) => event.type === "CONTENT_VIEW" && event.contentId && eventsContent.has(event.contentId)).length,
        shares: count("SHARE"),
      },
      videos: byContent,
      series: Array.from(seriesMap, ([date, values]) => ({ date, ...values })).sort((a, b) => a.date.localeCompare(b.date)),
    });
  } catch (error) {
    console.error("[API admin/stats]", error);
    return NextResponse.json({ error: "Impossible de charger les statistiques." }, { status: 500 });
  }
}
