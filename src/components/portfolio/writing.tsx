import Link from "next/link";
import { getPosts } from "@/lib/posts";

export function Writing() {
  const posts = getPosts();

  return (
    <section className="pf-writing" id="writing">
      <div className="pf-eyebrow pf-mono">
        <span>Writing</span>
        <span>({String(posts.length).padStart(2, "0")})</span>
      </div>

      <div className="pf-list">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="pf-row pf-reveal"
            data-cursor="READ"
          >
            <span className="n pf-mono">
              {new Date(post.date).getFullYear()}
            </span>
            <span className="t">{post.title}</span>
            <span className="s pf-mono">{post.readingTime}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
