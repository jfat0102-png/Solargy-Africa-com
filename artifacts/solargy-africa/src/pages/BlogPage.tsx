import { useState } from "react";
import { Link } from "wouter";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { useListBlogPosts, getListBlogPostsQueryKey } from "@workspace/api-client-react";

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState("");

  const params = selectedTag ? { tag: selectedTag } : {};
  const { data: posts = [], isLoading } = useListBlogPosts(params, {
    query: { queryKey: getListBlogPostsQueryKey(params) },
  });

  const allTags = [...new Set(posts.flatMap((p) => p.tags))];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-secondary via-secondary/95 to-secondary/85 py-14 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(247,166,20,0.08)_0%,transparent_70%)]" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 bg-primary/15 border border-primary/25 text-primary/90 text-[11px] font-display font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5">
            Solar Knowledge Hub
          </span>
          <h1 className="font-display font-extrabold text-white text-3xl sm:text-4xl mb-3">
            Solar Energy Blog
          </h1>
          <p className="text-white/55 max-w-md mx-auto text-sm leading-relaxed">
            Tips, guides, and insights to help you make the best solar energy decisions for your home or business.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
        {allTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            <button
              className={`flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-colors ${
                !selectedTag ? "bg-primary text-secondary border-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"
              }`}
              onClick={() => setSelectedTag("")}
              data-testid="tag-all"
            >
              All Posts
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                className={`flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full border transition-colors ${
                  selectedTag === tag ? "bg-primary text-secondary border-primary" : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                }`}
                onClick={() => setSelectedTag(selectedTag === tag ? "" : tag)}
                data-testid={`tag-${tag}`}
              >
                <Tag size={10} /> {tag}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-card border border-card-border rounded-xl overflow-hidden animate-pulse">
                <div className="h-44 bg-muted" />
                <div className="p-5 space-y-2">
                  <div className="h-3 bg-muted rounded w-1/3" />
                  <div className="h-4 bg-muted rounded w-4/5" />
                  <div className="h-3 bg-muted rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <h3 className="font-display font-bold text-lg text-foreground mb-2">No posts found</h3>
            <p className="text-sm">Check back soon for solar energy guides and tips.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group bg-card border border-card-border rounded-xl overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all"
                data-testid={`blog-card-${post.id}`}
              >
                <div className="h-44 bg-gradient-to-br from-secondary/90 via-secondary/70 to-accent/30 relative overflow-hidden flex items-end p-5">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(247,166,20,0.15)_0%,transparent_60%)]" />
                  <div className="relative flex flex-wrap gap-1.5">
                    {post.tags.map((t) => (
                      <span key={t} className="text-[10px] font-display font-bold uppercase tracking-wider bg-primary/20 text-primary border border-primary/25 px-2.5 py-0.5 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="flex items-center gap-1"><Clock size={11} /> {post.readMinutes} min read</span>
                    <span>{new Date(post.publishedAt).toLocaleDateString("en-NG", { month: "short", day: "numeric", year: "numeric" })}</span>
                  </div>
                  <h2 className="font-display font-bold text-foreground text-base leading-snug mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">By {post.author}</span>
                    <span className="flex items-center gap-1 text-xs font-semibold text-primary group-hover:gap-2 transition-all">
                      Read More <ArrowRight size={12} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
