import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts, getAllTags, formatDate } from "@/lib/content";
import { shareMetadata } from "@/lib/share";

const title = "Blog";
const description =
  "Writing and notes on engineering, design, and building things: AI, cloud and carbon credits, by Dayrl Lee, founder at Corplabs and HiTerra.";

export const metadata: Metadata = {
  // Tag-filtered views (/blog?tag=…) are the same collection re-sorted, so
  // they point back here rather than competing as near-duplicates.
  alternates: { canonical: "/blog" },
  title,
  description,
  ...shareMetadata({ path: "/blog", title: `${title} · Dayrl Lee`, description }),
};

export default async function BlogIndex({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const [posts, tags] = await Promise.all([getAllPosts(), getAllTags()]);
  const visible = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "clamp(40px,8vw,90px) clamp(20px,5vw,64px) 40px" }}>
      {/* header */}
      <header style={{ marginBottom: 40 }}>
        <div className="dl-mono" style={{ fontSize: 12, letterSpacing: ".22em", color: "var(--accent)", marginBottom: 14 }}>
          JOURNAL
        </div>
        <h1 style={{ fontSize: "clamp(34px,6vw,58px)", fontWeight: 700, letterSpacing: "-.03em", lineHeight: 1.02, margin: 0 }}>
          Writing &amp; notes
        </h1>
        <p style={{ marginTop: 16, maxWidth: 560, color: "var(--muted)", fontSize: 17, lineHeight: 1.6 }}>
          Occasional notes on engineering, design, and the things I build.
        </p>
      </header>

      {/* tag filter */}
      {tags.length > 0 && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 9, marginBottom: 34 }}>
          <Link className="dl-chip" data-active={!tag} href="/blog">
            All
          </Link>
          {tags.map((t) => (
            <Link key={t} className="dl-chip" data-active={t === tag} href={`/blog?tag=${encodeURIComponent(t)}`}>
              {t}
            </Link>
          ))}
        </div>
      )}

      {/* posts */}
      {visible.length === 0 ? (
        <p style={{ color: "var(--muted)", padding: "30px 0" }}>
          {tag ? (
            <>
              No posts tagged <strong style={{ color: "var(--text)" }}>{tag}</strong> yet.{" "}
              <Link href="/blog" style={{ color: "var(--accent)" }}>
                View all
              </Link>
            </>
          ) : (
            "No posts yet — check back soon."
          )}
        </p>
      ) : (
        <div className="dl-post-grid">
          {visible.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="dl-post-card">
              {post.coverImage ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img className="dl-post-cover" src={post.coverImage} alt="" loading={i < 3 ? "eager" : "lazy"} decoding="async" />
              ) : (
                <div className="dl-post-cover" />
              )}
              <div className="dl-post-body">
                <div className="dl-mono" style={{ fontSize: 11.5, color: "var(--muted)", letterSpacing: ".05em" }}>
                  {formatDate(post.publishedAt)} · {post.readingTime} min
                </div>
                <h2 style={{ margin: "8px 0 0", fontSize: "clamp(19px,2vw,22px)", fontWeight: 700, letterSpacing: "-.02em", lineHeight: 1.18 }}>
                  {post.title}
                </h2>
                <p
                  style={{
                    margin: "9px 0 0",
                    color: "var(--muted)",
                    fontSize: 14.5,
                    lineHeight: 1.55,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {post.summary}
                </p>
                {post.tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 7, marginTop: "auto", paddingTop: 16 }}>
                    {post.tags.map((t) => (
                      <span key={t} className="dl-chip" style={{ pointerEvents: "none" }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
