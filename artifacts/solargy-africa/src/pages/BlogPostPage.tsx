import { useParams, Link } from "wouter";
import { Clock, ArrowLeft, Tag, Calendar, User } from "lucide-react";
import { useGetBlogPost, getGetBlogPostQueryKey } from "@workspace/api-client-react";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading, isError } = useGetBlogPost(slug, {
    query: { enabled: !!slug, queryKey: getGetBlogPostQueryKey(slug) },
  });

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 animate-pulse">
        <div className="h-5 bg-muted rounded w-1/4 mb-8" />
        <div className="h-48 bg-muted rounded-2xl mb-8" />
        <div className="space-y-3">
          <div className="h-6 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-full" />
          <div className="h-4 bg-muted rounded w-2/3" />
        </div>
      </div>
    );
  }

  if (isError || !post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display font-bold text-2xl text-foreground mb-3">Article Not Found</h1>
        <p className="text-muted-foreground mb-6">This article doesn't exist or has been removed.</p>
        <Link href="/blog" className="text-primary font-semibold hover:underline flex items-center gap-1.5 justify-center">
          <ArrowLeft size={14} /> Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-secondary via-secondary/90 to-secondary/80 py-14 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(247,166,20,0.08)_0%,transparent_70%)]" />
        <div className="relative max-w-3xl mx-auto">
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-white/50 hover:text-primary text-sm transition-colors mb-6" data-testid="back-to-blog">
            <ArrowLeft size={14} /> Back to Blog
          </Link>
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((t) => (
              <span key={t} className="flex items-center gap-1.5 text-[11px] font-display font-bold uppercase tracking-wider bg-primary/15 text-primary border border-primary/25 px-3 py-1 rounded-full">
                <Tag size={9} /> {t}
              </span>
            ))}
          </div>
          <h1 className="font-display font-extrabold text-white text-2xl sm:text-3xl lg:text-4xl leading-tight mb-5">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-5 text-white/45 text-sm">
            <span className="flex items-center gap-1.5"><User size={13} /> {post.author}</span>
            <span className="flex items-center gap-1.5"><Calendar size={13} /> {new Date(post.publishedAt).toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })}</span>
            <span className="flex items-center gap-1.5"><Clock size={13} /> {post.readMinutes} min read</span>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <p className="text-lg text-muted-foreground leading-relaxed mb-8 font-medium border-l-4 border-primary pl-5 italic">
          {post.excerpt}
        </p>
        <div
          className="prose prose-sm max-w-none text-foreground prose-headings:font-display prose-headings:font-bold prose-a:text-primary prose-strong:text-foreground prose-li:text-foreground/80"
          dangerouslySetInnerHTML={{ __html: post.content.replace(/\n\n/g, "</p><p>").replace(/\n/g, "<br/>").replace(/^/, "<p>").replace(/$/, "</p>").replace(/##\s(.+)/g, "<h2>$1</h2>").replace(/###\s(.+)/g, "<h3>$1</h3>").replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>") }}
        />
        <div className="mt-12 pt-8 border-t border-border">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline" data-testid="back-to-blog-bottom">
            <ArrowLeft size={14} /> More Articles
          </Link>
        </div>
      </div>
    </div>
  );
}
