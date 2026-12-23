import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs, getRelatedPosts, getAdjacentPosts, formatDate, isoDateTime, isoDuration } from "@/lib/content";
import { MarkdocContent } from "../MarkdocContent";
import { ReadingProgress } from "../ReadingProgress";
import { TableOfContents } from "../TableOfContents";
import { ShareButtons } from "../ShareButtons";
import { PostEnhancements } from "../PostEnhancements";
import { ViewCounter } from "../ViewCounter";
import { JsonLd } from "../../JsonLd";
import { NewsletterSignup } from "../NewsletterSignup";
import { Comments } from "../Comments";

export async function generateStaticParams() {
  return (await getPostSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    alternates: { canonical: `/blog/${slug}` },
    title: post.title,
    description: post.summary,
    openGraph: {
      url: `/blog/${slug}`,
      siteName: "Dayrlism",
      title: post.title,
      description: post.summary,
      type: "article",
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.summary,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = await getRelatedPosts(slug, post.tags);
  const adjacent = await getAdjacentPosts(slug);
  const url = `https://dayrlism.info/blog/${slug}`;
  const absolute = (path: string) => (/^https?:\/\//.test(path) ? path : `https://dayrlism.info${path}`);
  const { video } = post;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: isoDateTime(post.publishedAt),
    dateModified: isoDateTime(post.publishedAt),
    keywords: post.tags.join(", "),
    wordCount: post.readingTime * 200,
    inLanguage: "en",
    author: { "@type": "Person", name: "Dayrl Lee", url: "https://dayrlism.info" },
    publisher: { "@id": "https://dayrlism.info/#person" },
    ...(post.coverImage ? { image: `https://dayrlism.info${post.coverImage}` } : {}),
    ...(video
      ? {
          video: {
            "@type": "VideoObject",
            name: post.title,
            description: post.summary,
            contentUrl: absolute(video.src),
            embedUrl: url,
            uploadDate: isoDateTime(post.publishedAt),
            ...(video.poster ? { thumbnailUrl: absolute(video.poster) } : {}),
            ...(video.duration ? { duration: isoDuration(video.duration) } : {}),
          },
        }
      : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ReadingProgress />
      <TableOfContents headings={post.headings} />

      <article style={{ maxWidth: 760, margin: "0 auto", padding: "clamp(32px,6vw,64px) clamp(20px,5vw,40px) 60px" }}>
        <Link className="dl-link-u dl-mono" href="/blog" style={{ fontSize: 12.5, color: "var(--muted)" }}>
          ← ALL POSTS
        </Link>

        <header style={{ margin: "26px 0 30px" }}>
          <div className="dl-mono" style={{ fontSize: 12, color: "var(--accent)", letterSpacing: ".06em" }}>
            {formatDate(post.publishedAt)} · {post.readingTime} min read
            <ViewCounter slug={slug} />
          </div>
          <h1 style={{ margin: "12px 0 0", fontSize: "clamp(30px,5vw,46px)", fontWeight: 700, letterSpacing: "-.03em", lineHeight: 1.06 }}>
            {post.title}
          </h1>
          <p style={{ margin: "16px 0 0", color: "var(--muted)", fontSize: 18, lineHeight: 1.55 }}>
            {post.summary}
          </p>
          {post.tags.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: 18 }}>
              {post.tags.map((t) => (
                <Link key={t} className="dl-chip" href={`/blog?tag=${encodeURIComponent(t)}`}>
                  {t}
                </Link>
              ))}
            </div>
          )}
        </header>

        {video ? (
          <div className="dl-post-video">
            <video
              controls
              playsInline
              preload="metadata"
              poster={video.poster ?? undefined}
              aria-label={`Video: ${post.title}`}
            >
              <source src={video.src} type="video/mp4" />
            </video>
          </div>
        ) : post.coverImage && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={post.coverImage}
            alt=""
            style={{
              width: "100%",
              aspectRatio: "1200 / 630",
              objectFit: "cover",
              borderRadius: 16,
              border: "1px solid var(--line)",
              display: "block",
              marginBottom: 38,
            }}
          />
        )}

        <div className="dl-prose">
          <MarkdocContent node={post.node} />
        </div>
        <PostEnhancements />

        <div style={{ marginTop: 44, borderTop: "1px solid var(--line)", paddingTop: 24 }}>
          <ShareButtons url={url} title={post.title} />
        </div>

        <NewsletterSignup />

        {related.length > 0 && (
          <section style={{ marginTop: 40 }}>
            <div className="dl-mono" style={{ fontSize: 12, letterSpacing: ".18em", color: "var(--accent)", marginBottom: 18 }}>
              RELATED
            </div>
            <div className="dl-related">
              {related.map((r) => (
                <Link key={r.slug} href={`/blog/${r.slug}`} className="dl-related-card">
                  <div className="dl-mono" style={{ fontSize: 11, color: "var(--muted)" }}>
                    {formatDate(r.publishedAt)} · {r.readingTime} min
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 15.5, marginTop: 6, lineHeight: 1.25 }}>{r.title}</div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {(adjacent.newer || adjacent.older) && (
          <nav className="dl-prevnext" aria-label="More posts">
            {adjacent.older ? (
              <Link href={`/blog/${adjacent.older.slug}`} className="dl-related-card">
                <div className="dl-mono" style={{ fontSize: 11, color: "var(--muted)" }}>← OLDER</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginTop: 6, lineHeight: 1.25 }}>{adjacent.older.title}</div>
              </Link>
            ) : (
              <span />
            )}
            {adjacent.newer ? (
              <Link href={`/blog/${adjacent.newer.slug}`} className="dl-related-card" style={{ textAlign: "right" }}>
                <div className="dl-mono" style={{ fontSize: 11, color: "var(--muted)" }}>NEWER →</div>
                <div style={{ fontWeight: 600, fontSize: 15, marginTop: 6, lineHeight: 1.25 }}>{adjacent.newer.title}</div>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}

        <Comments />
      </article>
    </>
  );
}
